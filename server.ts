import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId: string;
}

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailLower: string;
}

const OWNER_EMAIL = 'shay.etl.dayan@gmail.com';
const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();
const UPLOADS_DIR = path.resolve(ROOT_DIR, 'uploads');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

const MAX_VIDEO_BYTES = 80 * 1024 * 1024; // 80 MB
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MEDIA_TYPES: Record<string, { ext: string; maxBytes: number; kind: 'video' | 'image' }> = {
  'video/mp4': { ext: 'mp4', maxBytes: MAX_VIDEO_BYTES, kind: 'video' },
  'video/webm': { ext: 'webm', maxBytes: MAX_VIDEO_BYTES, kind: 'video' },
  'video/quicktime': { ext: 'mov', maxBytes: MAX_VIDEO_BYTES, kind: 'video' },
  'image/jpeg': { ext: 'jpg', maxBytes: MAX_IMAGE_BYTES, kind: 'image' },
  'image/png': { ext: 'png', maxBytes: MAX_IMAGE_BYTES, kind: 'image' },
  'image/webp': { ext: 'webp', maxBytes: MAX_IMAGE_BYTES, kind: 'image' },
};

const SAFE_UPLOAD_FILENAME_RE = /^[a-zA-Z0-9_-]+\.(mp4|webm|mov|jpg|jpeg|png|webp)$/;

function loadFirebaseConfig(): FirebaseAppletConfig {
  const cfgPath = path.resolve(ROOT_DIR, 'firebase-applet-config.json');
  const raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as Partial<FirebaseAppletConfig>;
  if (!raw.projectId || !raw.firestoreDatabaseId) {
    throw new Error('Missing Firebase configuration in firebase-applet-config.json.');
  }
  return {
    projectId: raw.projectId,
    firestoreDatabaseId: raw.firestoreDatabaseId,
  };
}

const firebaseConfig = loadFirebaseConfig();

let certCache: { certs: Record<string, string>; expiresAt: number } | null = null;

async function getGoogleCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (certCache && now < certCache.expiresAt) {
    return certCache.certs;
  }
  const resp = await fetch(
    'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
  );
  if (!resp.ok) {
    throw new Error(`Failed to fetch Firebase public keys (${resp.status}).`);
  }
  const certs = (await resp.json()) as Record<string, string>;
  const cc = resp.headers.get('cache-control') || '';
  const match = cc.match(/max-age=(\d+)/i);
  const maxAgeSec = match ? Math.max(60, Number(match[1])) : 3600;
  certCache = { certs, expiresAt: now + maxAgeSec * 1000 };
  return certs;
}

function decodeJwtPart(segment: string): Record<string, unknown> {
  const json = Buffer.from(segment, 'base64url').toString('utf8');
  return JSON.parse(json) as Record<string, unknown>;
}

async function verifyStaffFirebaseToken(authHeader: string | undefined): Promise<VerifiedFirebaseUser | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, signatureB64] = parts;
  let header: Record<string, unknown>;
  let payload: Record<string, unknown>;
  try {
    header = decodeJwtPart(headerB64);
    payload = decodeJwtPart(payloadB64);
  } catch {
    return null;
  }

  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || !header.kid) {
    return null;
  }

  const certs = await getGoogleCerts();
  const certPem = certs[header.kid];
  if (!certPem) return null;

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const validSig = verifier.verify(certPem, Buffer.from(signatureB64, 'base64url'));
  if (!validSig) return null;

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${firebaseConfig.projectId}`;
  const exp = typeof payload.exp === 'number' ? payload.exp : 0;
  const iat = typeof payload.iat === 'number' ? payload.iat : 0;
  const sub = typeof payload.sub === 'string' ? payload.sub : '';
  const email = typeof payload.email === 'string' ? payload.email : '';
  const emailVerified = payload.email_verified === true;
  const firebaseClaim =
    typeof payload.firebase === 'object' && payload.firebase !== null
      ? (payload.firebase as Record<string, unknown>)
      : null;
  const signInProvider = firebaseClaim?.sign_in_provider;

  if (
    payload.aud !== firebaseConfig.projectId ||
    payload.iss !== expectedIssuer ||
    exp <= nowSec ||
    iat > nowSec + 300 ||
    !sub ||
    !email ||
    !emailVerified ||
    signInProvider !== 'google.com'
  ) {
    return null;
  }

  const emailLower = email.toLowerCase();
  if (emailLower === OWNER_EMAIL) {
    return { uid: sub, email, emailLower };
  }

  // Verify active staff membership in Firestore using caller's own verified ID token
  const docUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    firebaseConfig.projectId
  )}/databases/${encodeURIComponent(
    firebaseConfig.firestoreDatabaseId
  )}/documents/teamMembers/${encodeURIComponent(emailLower)}`;

  const memberResp = await fetch(docUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!memberResp.ok) return null;

  const memberJson = (await memberResp.json()) as {
    fields?: {
      status?: { stringValue?: string };
      role?: { stringValue?: string };
    };
  };
  const status = memberJson.fields?.status?.stringValue;
  const role = memberJson.fields?.role?.stringValue;
  if (
    status !== 'Active' ||
    !role ||
    !['Super Admin', 'Studio Producer', 'Content Curator'].includes(role)
  ) {
    return null;
  }

  return { uid: sub, email, emailLower };
}

function hasValidMagicBytes(buf: Buffer, mimeType: string): boolean {
  if (buf.length < 12) return false;
  if (mimeType === 'video/mp4' || mimeType === 'video/quicktime') {
    return buf.subarray(4, 8).toString('ascii') === 'ftyp';
  }
  if (mimeType === 'video/webm') {
    return buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3;
  }
  if (mimeType === 'image/jpeg') {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (mimeType === 'image/webp') {
    return (
      buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buf.subarray(8, 12).toString('ascii') === 'WEBP'
    );
  }
  return false;
}

async function startServer() {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);

  // Safe uploaded media serving with byte-range streaming for video playback
  app.use('/uploads', (req, res, next) => {
    const cleanName = req.path.replace(/^\/+/, '');
    if (!SAFE_UPLOAD_FILENAME_RE.test(cleanName)) {
      res.status(404).end();
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    next();
  });
  app.use('/uploads', express.static(UPLOADS_DIR, { acceptRanges: true, index: false }));

  // Authenticated staff media upload endpoint (binary stream)
  app.post('/api/media/upload', async (req, res) => {
    try {
      const user = await verifyStaffFirebaseToken(req.headers.authorization);
      if (!user) {
        res.status(401).json({ error: 'נדרש אימות מנהל מורשה לצורך העלאת מדיה.' });
        return;
      }

      const rawContentType = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
      const mediaSpec = ALLOWED_MEDIA_TYPES[rawContentType];
      if (!mediaSpec) {
        res.status(400).json({ error: 'סוג הקובץ אינו נתמך. מותר להעלות MP4, WebM, MOV, JPG, PNG או WebP.' });
        return;
      }

      const contentLength = Number(req.headers['content-length'] || 0);
      if (Number.isFinite(contentLength) && contentLength > mediaSpec.maxBytes) {
        res.status(413).json({
          error:
            mediaSpec.kind === 'video'
              ? 'גודל הסרטון חורג מהמותר (עד 80MB).'
              : 'גודל התמונה חורג מהמותר (עד 5MB).',
        });
        return;
      }

      const chunks: Buffer[] = [];
      let totalBytes = 0;
      let aborted = false;

      req.on('data', (chunk: Buffer) => {
        if (aborted) return;
        totalBytes += chunk.length;
        if (totalBytes > mediaSpec.maxBytes) {
          aborted = true;
          res.status(413).json({
            error:
              mediaSpec.kind === 'video'
                ? 'גודל הסרטון חורג מהמותר (עד 80MB).'
                : 'גודל התמונה חורג מהמותר (עד 5MB).',
          });
          req.destroy();
          return;
        }
        chunks.push(chunk);
      });

      req.on('error', () => {
        if (!res.headersSent) {
          res.status(400).json({ error: 'העלאת הקובץ נקטעה.' });
        }
      });

      req.on('end', () => {
        if (aborted || res.headersSent) return;
        const buffer = Buffer.concat(chunks);
        if (!hasValidMagicBytes(buffer, rawContentType)) {
          res.status(400).json({ error: 'תוכן הקובץ אינו תואם לפורמט המבוקש.' });
          return;
        }

        const safeFilename = `media-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${mediaSpec.ext}`;
        const targetPath = path.resolve(UPLOADS_DIR, safeFilename);
        if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
          res.status(400).json({ error: 'נתיב קובץ לא תקין.' });
          return;
        }

        fs.writeFileSync(targetPath, buffer);
        res.status(201).json({
          url: `/uploads/${safeFilename}`,
          size: buffer.length,
          mimeType: rawContentType,
        });
      });
    } catch {
      if (!res.headersSent) {
        res.status(500).json({ error: 'שגיאת שרת בעיבוד הקובץ.' });
      }
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR, { index: false }));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) {
        res.status(404).end();
        return;
      }
      res.sendFile(path.resolve(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Maison M server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
