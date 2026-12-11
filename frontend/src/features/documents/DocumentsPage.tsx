
import React, { useMemo, useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  History,
  Plus,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { useAuth } from '../auth/hooks/useAuth';
import type {
  ClubDocument,
  DocumentCategory,
} from './documents.types';
import { MOCK_DOCUMENTS } from './mockDocumentsData';

const CATEGORIES: ('ALL' | DocumentCategory)[] = [
  'ALL',
  'SRS & Specs',
  'Meeting Minutes',
  'Design & UI',
  'Event Reports',
  'Templates',
];

const ALLOWED_EXTENSIONS = ['pdf', 'docx', 'xlsx', 'png', 'md'];
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

export const DocumentsPage: React.FC = () => {
  const { user, hasRole } = useAuth();
  const isAdmin = hasRole([
    'ADMIN',
    'CEO',
    'DIRECTOR',
    'COORDINATOR',
    'PROJECT_MANAGER',
    'TEAM_LEADER',
  ]);

  const [documents, setDocuments] = useState<ClubDocument[]>(MOCK_DOCUMENTS);
  const [selectedDocId, setSelectedDocId] = useState<string>(
    MOCK_DOCUMENTS[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'ALL' | DocumentCategory
  >('ALL');

  // Upload Modal State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] =
    useState<DocumentCategory>('SRS & Specs');
  const [docDescription, setDocDescription] = useState('');
  const [changeNote, setChangeNote] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState('');

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesCategory =
        selectedCategory === 'ALL' || doc.category === selectedCategory;
      const matchesSearch =
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [documents, selectedCategory, searchQuery]);

  const selectedDocument = useMemo(
    () =>
      documents.find((d) => d.id === selectedDocId) ||
      filteredDocuments[0] ||
      null,
    [documents, selectedDocId, filteredDocuments]
  );

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];

    if (!file) {
      setSelectedFile(null);
      return;
    }

    const ext = file.name.split('.').pop()?.toLowerCase() || '';

    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setSelectedFile(null);
      setUploadError(
        `Unsupported file type (.${ext}). Allowed formats: PDF, DOCX, XLSX, PNG, MD.`
      );
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null);
      setUploadError('File exceeds the 10 MB maximum upload limit.');
      return;
    }

    setSelectedFile(file);

    if (!docTitle.trim()) {
      setDocTitle(
        file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ')
      );
    }
  };

  const formatBytes = (bytes: number): string => {
    if (bytes < 1024 * 1024) {
      return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const handleUploadSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault();

    if (!isAdmin) return;

    if (!docTitle.trim()) {
      setUploadError('Please enter a document title.');
      return;
    }

    if (!selectedFile) {
      setUploadError('Please select a valid file to upload.');
      return;
    }

    const ext = (
      selectedFile.name.split('.').pop()?.toUpperCase() || 'PDF'
    ) as ClubDocument['fileType'];

    const formattedSize = formatBytes(selectedFile.size);
    const today = new Date().toISOString().slice(0, 10);
    const uploaderName = user?.full_name || 'Coordinator';

    const newDoc: ClubDocument = {
      id: `doc-${Date.now()}`,
      title: docTitle.trim(),
      fileName: selectedFile.name,
      fileType: ext,
      fileSize: formattedSize,
      category: docCategory,
      uploadedBy: uploaderName,
      updatedAt: today,
      description:
        docDescription.trim() || 'Uploaded to club document repository.',
      currentVersion: 'v1.0',
      versions: [
        {
          version: 'v1.0',
          uploadedAt: today,
          uploadedBy: uploaderName,
          fileSize: formattedSize,
          changeNote: changeNote.trim() || 'Initial document upload.',
        },
      ],
    };

    setDocuments((prev) => [newDoc, ...prev]);
    setSelectedDocId(newDoc.id);
    setDocTitle('');
    setDocDescription('');
    setChangeNote('');
    setSelectedFile(null);
    setUploadError('');
    setIsUploadModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 text-[#0a0a0a]">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0a0a0a]">
            Club Document Repository
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            {isAdmin
              ? 'Centralized storage for SRS documents, UI guides, meeting minutes, and version history.'
              : 'Browse and download shared SRS documents, UI guides, meeting minutes, and templates.'}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a0a0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
          >
            <Plus className="h-4 w-4" />
            Upload Document
          </button>
        )}
      </div>

      {/* Search & Category Filter Bar */}
      <div className="mb-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
        <div className="relative w-full lg:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search by title, filename, or uploader..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm text-neutral-800 placeholder-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'bg-neutral-900 text-white'
                  : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {cat === 'ALL' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Repository List + Detail/Version Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Document List */}
        <div className="space-y-3 lg:col-span-7">
          {filteredDocuments.length === 0 ? (
            <div className="rounded-xl border border-neutral-200 bg-white p-10 text-center">
              <FolderOpen className="mx-auto h-8 w-8 text-neutral-400" />
              <p className="mt-2 text-sm font-medium text-neutral-700">
                No documents found
              </p>
              <p className="text-xs text-neutral-500">
                Try adjusting your search or category filter.
              </p>
            </div>
          ) : (
            filteredDocuments.map((doc) => {
              const isSelected = selectedDocument?.id === doc.id;

              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDocId(doc.id)}
                  className={`cursor-pointer rounded-xl border p-4 transition ${
                    isSelected
                      ? 'border-[#0a0a0a] bg-white ring-1 ring-[#0a0a0a] shadow-sm'
                      : 'border-neutral-200 bg-white hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 rounded-lg bg-neutral-50 p-2 text-neutral-600">
                        {doc.fileType === 'XLSX' ? (
                          <FileSpreadsheet className="h-5 w-5" />
                        ) : (
                          <FileText className="h-5 w-5" />
                        )}
                      </div>

                      <div>
                        <h3 className="font-semibold text-neutral-900">
                          {doc.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-neutral-500">
                          {doc.fileName} • {doc.fileSize} • Updated{' '}
                          {doc.updatedAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-xs font-semibold text-neutral-700">
                        {doc.currentVersion}
                      </span>
                      <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
                        {doc.category}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Document Detail & Version History */}
        <div className="lg:col-span-5">
          {selectedDocument ? (
            <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3 border-b border-neutral-100 pb-4">
                <div>
                  <span className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-xs font-medium text-neutral-700">
                    {selectedDocument.category}
                  </span>

                  <h2 className="mt-2 text-lg font-bold text-neutral-900">
                    {selectedDocument.title}
                  </h2>

                  <p className="mt-1 text-xs text-neutral-500">
                    Uploaded by {selectedDocument.uploadedBy} •{' '}
                    {selectedDocument.fileType} ({selectedDocument.fileSize})
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    alert(
                      `Downloading ${selectedDocument.fileName} (${selectedDocument.currentVersion})...`
                    )
                  }
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Description
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  {selectedDocument.description}
                </p>
              </div>

              {/* Version History */}
              <div className="mt-6">
                <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
                  <History className="h-4 w-4 text-neutral-600" />
                  Version History ({selectedDocument.versions.length})
                </h3>

                <div className="space-y-2.5">
                  {selectedDocument.versions.map((ver, index) => (
                    <div
                      key={ver.version}
                      className="rounded-lg border border-neutral-200 bg-neutral-50/70 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-neutral-900">
                            {ver.version}
                          </span>

                          {index === 0 && (
                            <span className="rounded-full border border-[#0a0a0a] bg-[#0a0a0a] px-2 py-0.5 text-[11px] font-semibold text-white">
                              Latest
                            </span>
                          )}
                        </div>

                        <span className="text-xs text-neutral-500">
                          {ver.uploadedAt} • {ver.fileSize}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-neutral-600">
                        {ver.changeNote}
                      </p>

                      <p className="mt-1 text-[11px] text-neutral-400">
                        By {ver.uploadedBy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* UPLOAD MODAL (Management only) */}
      {isAdmin && isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 className="text-lg font-semibold text-neutral-900">
                Upload Club Document
              </h3>

              <button
                onClick={() => setIsUploadModalOpen(false)}
                className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Select File (PDF, DOCX, XLSX, PNG, MD — Max 10 MB)
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-50 p-4 text-center transition hover:border-neutral-500 hover:bg-neutral-50/30">
                  <Upload className="h-6 w-6 text-neutral-600" />

                  <span className="mt-1.5 text-xs font-medium text-neutral-700">
                    {selectedFile
                      ? `${selectedFile.name} (${formatBytes(selectedFile.size)})`
                      : 'Click to choose a file'}
                  </span>

                  <input
                    type="file"
                    accept=".pdf,.docx,.xlsx,.png,.md"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Document Title
                </label>

                <input
                  type="text"
                  placeholder="e.g., Sprint 2 Architecture Report"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Category
                </label>

                <select
                  value={docCategory}
                  onChange={(e) =>
                    setDocCategory(e.target.value as DocumentCategory)
                  }
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                >
                  {CATEGORIES.filter((c) => c !== 'ALL').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Description & Version Note
                </label>

                <textarea
                  rows={2}
                  placeholder="Brief summary of contents..."
                  value={docDescription}
                  onChange={(e) => setDocDescription(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                />
              </div>

              {uploadError && (
                <p className="rounded-lg border border-neutral-200 bg-neutral-50 p-2.5 text-xs font-medium text-neutral-700">
                  {uploadError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  Upload File
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentsPage;
