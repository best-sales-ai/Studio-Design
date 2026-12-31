export interface GalleryItem {
  id: string;
  title: string;
  client: string;
  category: 'Commercial' | 'Narrative' | 'VFX & CGI' | 'Fashion' | 'Music Video' | 'Experimental';
  thumbnailUrl: string;
  videoUrl: string;
  duration: string;
  year: string;
  description: string;
  awards?: string[];
  featured: boolean;
  director: string;
  tags: string[];
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  phone?: string;
  projectType: string;
  budget: string;
  message: string;
  status: 'New' | 'Contacted' | 'Proposal Sent' | 'Booked' | 'Archived';
  createdAt: string;
  notes: { id: string; text: string; date: string; author: string }[];
}

export interface StudioProfile {
  studioName: string;
  logoUrl: string;
  founderName: string;
  founderTitle: string;
  founderPhotoUrl: string;
  slogan: string;
  bio: string;
  email: string;
  phone: string;
}

export type AdminRole = 'Super Admin' | 'Studio Producer' | 'Content Curator';

export interface TeamMemberAuthority {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  status: 'Active' | 'Pending';
  lastLogin: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientTitle: string;
  company: string;
  avatarUrl: string;
}
