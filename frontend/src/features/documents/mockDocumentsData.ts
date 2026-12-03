import type { ClubDocument } from './documents.types';

export const MOCK_DOCUMENTS: ClubDocument[] = [
  {
    id: 'doc-401',
    title: 'Club Tracking System — Frontend Responsibility Allocation',
    fileName: 'Frontend_Team_Allocation_Final.pdf',
    fileType: 'PDF',
    fileSize: '1.4 MB',
    category: 'SRS & Specs',
    uploadedBy: 'Punya K (Frontend Lead)',
    updatedAt: '2026-11-20',
    description:
      'Final 4-member ownership breakdown, folder structure, Git branch rules, and module deliverables for Team Algebra.',
    currentVersion: 'v2.1',
    versions: [
      {
        version: 'v2.1',
        uploadedAt: '2026-11-20',
        uploadedBy: 'Punya K',
        fileSize: '1.4 MB',
        changeNote: 'Added Member 4 sub-module breakdown and PR review rules.',
      },
      {
        version: 'v2.0',
        uploadedAt: '2026-11-18',
        uploadedBy: 'Punya K',
        fileSize: '1.2 MB',
        changeNote: 'Updated monorepo folder tree under frontend/src.',
      },
      {
        version: 'v1.0',
        uploadedAt: '2026-11-14',
        uploadedBy: 'Admin Coordinator',
        fileSize: '940 KB',
        changeNote: 'Initial draft allocation document.',
      },
    ],
  },
  {
    id: 'doc-402',
    title: '60-30-10 Tailwind Design System & Token Guide',
    fileName: 'Algebra_UI_Tokens_v1.pdf',
    fileType: 'PDF',
    fileSize: '820 KB',
    category: 'Design & UI',
    uploadedBy: 'Ananya S',
    updatedAt: '2026-11-20',
    description:
      'Standardized color tokens (Slate 900/50, Indigo 600, Emerald, Amber, Rose) and badge rules across all frontend routes.',
    currentVersion: 'v1.2',
    versions: [
      {
        version: 'v1.2',
        uploadedAt: '2026-11-20',
        uploadedBy: 'Ananya S',
        fileSize: '820 KB',
        changeNote: 'Added semantic attendance & leave status badge tokens.',
      },
      {
        version: 'v1.0',
        uploadedAt: '2026-11-17',
        uploadedBy: 'Punya K',
        fileSize: '610 KB',
        changeNote: 'Initial color palette and App Shell sidebar tokens.',
      },
    ],
  },
  {
    id: 'doc-403',
    title: 'PostgreSQL Core Schema & REST Endpoint Contract',
    fileName: 'Club_Tracker_API_Schema.xlsx',
    fileType: 'XLSX',
    fileSize: '540 KB',
    category: 'SRS & Specs',
    uploadedBy: 'Sneha D (Database)',
    updatedAt: '2026-11-19',
    description:
      'Database table definitions and JSON field mappings for users, projects, tasks, attendance_records, and meetings.',
    currentVersion: 'v1.1',
    versions: [
      {
        version: 'v1.1',
        uploadedAt: '2026-11-19',
        uploadedBy: 'Sneha D',
        fileSize: '540 KB',
        changeNote: 'Added verification_source enum (Camera / Manual).',
      },
    ],
  },
  {
    id: 'doc-404',
    title: 'Weekly Sprint Sync Minutes — Nov 20',
    fileName: 'Minutes_2026_11_20.docx',
    fileType: 'DOCX',
    fileSize: '310 KB',
    category: 'Meeting Minutes',
    uploadedBy: 'Ananya S',
    updatedAt: '2026-11-20',
    description:
      'Summary of architecture decisions, branch handoffs, and sprint deadlines.',
    currentVersion: 'v1.0',
    versions: [
      {
        version: 'v1.0',
        uploadedAt: '2026-11-20',
        uploadedBy: 'Ananya S',
        fileSize: '310 KB',
        changeNote: 'Uploaded approved minutes from Sprint Sync.',
      },
    ],
  },
];