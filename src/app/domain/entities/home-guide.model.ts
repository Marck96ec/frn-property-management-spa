export interface HomeGuide {
  id: string;
  title: string;
  category: 'APPLIANCES' | 'UTILITIES' | 'EMERGENCY' | 'MAINTENANCE' | 'GENERAL';
  description: string;
  content: string;
  steps?: {
    stepNumber: number;
    title: string;
    description: string;
    imageUrl?: string;
  }[];
  tags: string[];
  videoUrl?: string;
  pdfUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}
