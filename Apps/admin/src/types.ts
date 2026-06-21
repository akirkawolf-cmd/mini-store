// src/types.ts
export interface App {
  id: number;
  title: string;
  category: string;
  description: string;
  icon: string;
  rating: number;
}

export type AppFormData = Omit<App, 'id'>;