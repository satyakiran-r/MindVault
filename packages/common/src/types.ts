export interface Note {
  id: string;
  title: string;
  content: string;
  encrypted?: boolean;
  tags?: string[];
}
