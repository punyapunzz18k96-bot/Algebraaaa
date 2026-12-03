export type DocumentCategory =
  | 'SRS & Specs'
  | 'Meeting Minutes'
  | 'Design & UI'
  | 'Event Reports'
  | 'Templates';

export interface DocumentVersion {
  version: string;
  uploadedAt: string; // YYYY-MM-DD
  uploadedBy: string;
  fileSize: string;
  changeNote: string;
}

export interface ClubDocument {
  id: string;
  title: string;
  fileName: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'PNG' | 'MD';
  fileSize: string;
  category: DocumentCategory;
  uploadedBy: string;
  updatedAt: string;
  description: string;
  currentVersion: string;
  versions: DocumentVersion[];
}