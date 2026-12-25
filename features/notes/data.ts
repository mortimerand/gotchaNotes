export type Note = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  updatedAt: string;
  cover?: string;
};

export const notes: Note[] = [];
