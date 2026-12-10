export interface Education {
  id: string;

  qualification: string;

  institution: string;

  location?: string;

  startDate?: string;

  endDate: string;

  description?: string;

  highlights?: string[];
}
