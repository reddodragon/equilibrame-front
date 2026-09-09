export interface Fair {
  id: string;
  title: string;
  date: string;
  location: string;
  hours: string;
  description: string;
  tag: string;
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFairInput {
  title: string;
  date: string;
  location: string;
  hours: string;
  description: string;
  tag: string;
  imageUrl?: string | null;
}

