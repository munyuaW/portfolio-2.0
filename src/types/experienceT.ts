export interface Experience {
  id: string;

  role: string;

  organization: string;

  location?: string;

  employmentType?: string;

  startDate: string;

  endDate?: string;

  description: string;

  responsibilities: string[];

  achievements?: string[];
}
