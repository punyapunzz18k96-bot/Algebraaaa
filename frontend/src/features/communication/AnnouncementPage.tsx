import React, { useMemo, useState } from 'react';
import {
  Megaphone,
  Pin,
  Plus,
  Search,
  Users,
  X,
} from 'lucide-react';
import type {
  Announcement,
  AnnouncementAudience,
  AnnouncementPriority,
} from './communication.types';
import { MOCK_ANNOUNCEMENTS } from './mockAnnouncementsData';

const PRIORITY_STYLES: Record<AnnouncementPriority, string> = {
  Normal: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  Important: 'bg-neutral-200 text-[#0a0a0a] border-neutral-300',
  Urgent: 'bg-[#0a0a0a] text-white border-[#0a0a0a]',
};

export const AnnouncementsPage: React.FC = () => {
  const [announcements, setAnnouncements] =
    useState<Announcement[]>(MOCK_ANNOUNCEMENTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<
    'ALL' | AnnouncementPriority
  >('ALL');

  // Create Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<AnnouncementPriority>('Normal');
  const [audience, setAudience] =
    useState<AnnouncementAudience>('All Members');
  const [pinned, setPinned] = useState(false);
  const [formError, setFormError] = useState('');

  const filteredAnnouncements = useMemo(() => {
    return announcements
      .filter((ann) => {
        const matchesPriority =
          priorityFilter === 'ALL' || ann.priority === priorityFilter;
        const matchesSearch =
          ann.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ann.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ann.authorName.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesPriority && matchesSearch;
      })
      .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  }, [announcements, priorityFilter, searchQuery]);

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setFormError('Title and announcement message are required.');
      return;
    }

    const now = new Date();
    const formattedDate = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)}`;

    const newAnnouncement: Announcement = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      priority,
      audience,
      authorName: 'Ananya S (Member 4)',
      authorRole: 'Activity Coordinator',
      postedAt: formattedDate,
      pinned,
    };

    setAnnouncements((prev) => [newAnnouncement, ...prev]);
    setTitle('');
    setContent('');
    setPriority('Normal');
    setAudience('All Members');
    setPinned(false);
    setFormError('');
    setIsModalOpen(false);
  };

  const handleTogglePin = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((ann) =>
        ann.id === id ? { ...ann, pinned: !ann.pinned } : ann
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 text-[#0a0a0a]">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0a0a0a]">
            Club Announcements Board
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Official club notices, sprint deadlines, and coordinator updates.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a0a0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
        >
          <Plus className="h-4 w-4" />
          New Announcement
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search announcements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 bg-white py-2 pl-9 pr-3 text-sm text-neutral-800 placeholder-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['ALL', 'Urgent', 'Important', 'Normal'] as const).map((level) => (
            <button
              key={level}
              onClick={() => setPriorityFilter(level)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                priorityFilter === level
                  ? 'bg-neutral-900 text-white'
                  : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {level === 'ALL' ? 'All Notices' : level}
            </button>
          ))}
        </div>
      </div>

      {/* Announcements Feed */}
      <div className="space-y-4">
        {filteredAnnouncements.length === 0 ? (
          <div className="rounded-xl border border-neutral-200 bg-white p-10 text-center">
            <Megaphone className="mx-auto h-8 w-8 text-neutral-400" />
            <p className="mt-2 text-sm font-medium text-neutral-700">
              No announcements match your filter
            </p>
          </div>
        ) : (
          filteredAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className={`rounded-xl border bg-white p-5 shadow-sm transition ${
                ann.pinned
                  ? 'border-[#0a0a0a] ring-1 ring-[#0a0a0a]/10'
                  : 'border-neutral-200'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {ann.pinned && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#0a0a0a] bg-white px-2 py-0.5 text-xs font-bold text-[#0a0a0a]">
                        <Pin className="h-3 w-3" />
                        Pinned
                      </span>
                    )}
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                        PRIORITY_STYLES[ann.priority]
                      }`}
                    >
                      {ann.priority}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-600">
                      <Users className="h-3 w-3" />
                      {ann.audience}
                    </span>
                  </div>

                  <h2 className="pt-1 text-lg font-bold text-neutral-900">
                    {ann.title}
                  </h2>
                </div>

                <button
                  onClick={() => handleTogglePin(ann.id)}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100"
                >
                  {ann.pinned ? 'Unpin' : 'Pin'}
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {ann.content}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-xs text-neutral-500">
                <span>
                  Posted by{' '}
                  <strong className="font-medium text-neutral-700">
                    {ann.authorName}
                  </strong>{' '}
                  ({ann.authorRole})
                </span>
                <span>{ann.postedAt}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* CREATE ANNOUNCEMENT MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 className="text-lg font-semibold text-neutral-900">
                Publish Announcement
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleCreateAnnouncement}
              className="mt-4 space-y-4"
            >
              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Headline
                </label>
                <input
                  type="text"
                  placeholder="e.g., Hackathon Demo Schedule"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) =>
                      setPriority(e.target.value as AnnouncementPriority)
                    }
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                  >
                    <option value="Normal">Normal</option>
                    <option value="Important">Important</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    Target Audience
                  </label>
                  <select
                    value={audience}
                    onChange={(e) =>
                      setAudience(e.target.value as AnnouncementAudience)
                    }
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                  >
                    <option value="All Members">All Members</option>
                    <option value="Team Leaders">Team Leaders</option>
                    <option value="Frontend Team">Frontend Team</option>
                    <option value="Backend & DB">Backend & DB</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your announcement details..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-medium text-neutral-700">
                <input
                  type="checkbox"
                  checked={pinned}
                  onChange={(e) => setPinned(e.target.checked)}
                  className="h-4 w-4 rounded border-neutral-300 text-neutral-600 focus:ring-neutral-500"
                />
                Pin this announcement to the top of the board
              </label>

              {formError && (
                <p className="rounded-lg border border-neutral-200 bg-neutral-50 p-2.5 text-xs text-neutral-700">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#0a0a0a] px-4 py-2 text-sm font-semibold text-white hover:bg-neutral-800"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementsPage;