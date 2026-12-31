# Maison M — Firestore Security Specification

## 1. Data Invariants
- Only verified Google Sign-In accounts (`request.auth.token.firebase.sign_in_provider == 'google.com'` and `email_verified == true`) can authenticate to the CRM.
- The primary owner account (`shay.etl.dayan@gmail.com`) is the immutable Super Admin and cannot be deleted or demoted.
- Additional staff roles live exclusively in `/teamMembers/{lowercasedEmail}` and are managed only by Super Admins.
- Leads (`/leads/{leadId}`) contain customer PII (email, phone, message) and are write-only for public visitors (creating with `status == 'New'` and `createdAt == request.time`), and readable/editable/deletable only by Super Admin and Studio Producer roles.
- Lead notes live in `/leads/{leadId}/notes/{noteId}` and enforce parent lead existence via `exists(...)` plus `authorUid == request.auth.uid`.
- Gallery items and the studio profile are publicly readable (`get`/`list` for gallery, `get` for `studioProfile/main`) and writable only by authorized roles.
- All document IDs are strictly regex-validated, all strings have explicit `.size()` bounds, all arrays have `.size() <= 15`, and all timestamps require `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Lead Read**: `GET /leads` without auth token -> DENIED.
2. **Unauthorized Google Account Lead Read**: `GET /leads` signed in as `attacker@gmail.com` -> DENIED.
3. **Unverified Email Spoof**: `GET /leads` with `email: "shay.etl.dayan@gmail.com"` and `email_verified: false` -> DENIED.
4. **Non-Google Provider Spoof**: `GET /leads` with `sign_in_provider: "password"` even with matching email -> DENIED.
5. **Lead Status Tampering on Public Create**: `CREATE /leads/l1` with `{ ..., status: "Booked" }` -> DENIED.
6. **Lead Shadow Field Injection**: `CREATE /leads/l1` with extra field `isAdmin: true` -> DENIED.
7. **Lead Forged Timestamp**: `CREATE /leads/l1` with client-supplied past/future `createdAt` -> DENIED.
8. **Self-Assigned Admin Role**: `CREATE /teamMembers/attacker@gmail.com` with `{ role: "Super Admin" }` by attacker -> DENIED.
9. **Owner Account Deletion**: `DELETE /teamMembers/shay.etl.dayan@gmail.com` -> DENIED.
10. **Content Curator Reading PII**: `GET /leads` signed in as a `Content Curator` -> DENIED.
11. **XSS URL Injection in Gallery**: `CREATE /galleryItems/g1` with `videoUrl: "javascript:alert(1)"` -> DENIED.
12. **ID Poisoning & Oversized Payload**: `CREATE /leads/<500-char-id>` or `message` > 3000 chars -> DENIED.
