export interface ProfileHighlight {
  title: string;
  description: string;
}

export interface Profile {
  name: string;
  initials: string;

  role: string;
  tagline: string;
  bio: string;

  about: string[];

  location: string;
  email: string;
  whatsAppNumber: string;

  resumeUrl?: string;
  profileImage?: string;

  highlights: ProfileHighlight[];
}
