export interface Project {
  id: number;
  name: string;
  stack: string;
  description: string;
  feature: string[] | null;

  image: string[] | null;
  demo: string | null;

  figma: string | null;
  github: string | null;

  startDate: Date | null;
  endDate: Date | null; 
}
