import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  CheckSquare,
  FileText,
  ListChecks,
  MapPin,
  Plus,
  Users,
  X,
} from 'lucide-react';
import type {
  ActionItem,
  ActionItemStatus,
  Meeting,
  MeetingStatus,
} from './meetings.types';
import { MOCK_MEETINGS } from './mockMeetingsData';

const MEETING_STATUS_STYLES: Record<MeetingStatus, string> = {
  Scheduled: 'bg-neutral-100 text-[#0a0a0a] border-neutral-300',
  Completed: 'bg-[#0a0a0a] text-white border-[#0a0a0a]',
  Cancelled: 'bg-white text-[#0a0a0a] border-2 border-[#0a0a0a] font-bold',
};

const ACTION_STATUS_STYLES: Record<ActionItemStatus, string> = {
  Pending: 'bg-neutral-100 text-neutral-700 border-neutral-300',
  'In Progress': 'bg-neutral-200 text-[#0a0a0a] border-neutral-400',
  Completed: 'bg-[#0a0a0a] text-white border-[#0a0a0a]',
};

export const MeetingsPage: React.FC = () => {
  const [meetings, setMeetings] = useState<Meeting[]>(MOCK_MEETINGS);
  const [selectedMeetingId, setSelectedMeetingId] = useState<string>(
    MOCK_MEETINGS[0].id
  );

  // Create Meeting Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('2026-11-25');
  const [startTime, setStartTime] = useState('17:00');
  const [endTime, setEndTime] = useState('18:00');
  const [venue, setVenue] = useState('');
  const [agendaText, setAgendaText] = useState('');
  const [formError, setFormError] = useState('');

  // Inline Minutes & Action Item Form State
  const [newDecision, setNewDecision] = useState('');
  const [actionTitle, setActionTitle] = useState('');
  const [actionAssignee, setActionAssignee] = useState('');
  const [actionDueDate, setActionDueDate] = useState('2026-11-28');

  const selectedMeeting = useMemo(
    () => meetings.find((m) => m.id === selectedMeetingId) || meetings[0],
    [meetings, selectedMeetingId]
  );

  const handleCreateMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !venue.trim() || !date) {
      setFormError('Title, date, and venue are required.');
      return;
    }

    const parsedAgenda = agendaText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    const newMeeting: Meeting = {
      id: `mtg-${Date.now()}`,
      title: title.trim(),
      date,
      startTime,
      endTime,
      venue: venue.trim(),
      status: 'Scheduled',
      organizer: 'Member 4 (Coordinator)',
      agenda:
        parsedAgenda.length > 0
          ? parsedAgenda
          : ['General club progress check-in'],
      participants: selectedMeeting ? [...selectedMeeting.participants] : [],
      minutes: 'Minutes will be updated during the meeting.',
      decisions: [],
      actionItems: [],
    };

    setMeetings((prev) => [newMeeting, ...prev]);
    setSelectedMeetingId(newMeeting.id);
    setTitle('');
    setVenue('');
    setAgendaText('');
    setFormError('');
    setIsModalOpen(false);
  };

  const handleToggleParticipant = (memberId: string) => {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === selectedMeeting.id
          ? {
              ...m,
              participants: m.participants.map((p) =>
                p.memberId === memberId ? { ...p, attended: !p.attended } : p
              ),
            }
          : m
      )
    );
  };

  const handleMinutesChange = (updatedMinutes: string) => {
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === selectedMeeting.id ? { ...m, minutes: updatedMinutes } : m
      )
    );
  };

  const handleAddDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDecision.trim()) return;
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === selectedMeeting.id
          ? { ...m, decisions: [...m.decisions, newDecision.trim()] }
          : m
      )
    );
    setNewDecision('');
  };

  const handleAddActionItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionTitle.trim() || !actionAssignee.trim()) return;
    const item: ActionItem = {
      id: `act-${Date.now()}`,
      title: actionTitle.trim(),
      assigneeName: actionAssignee.trim(),
      dueDate: actionDueDate,
      status: 'Pending',
    };
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === selectedMeeting.id
          ? { ...m, actionItems: [...m.actionItems, item] }
          : m
      )
    );
    setActionTitle('');
    setActionAssignee('');
  };

  const handleCycleActionStatus = (actionId: string) => {
    const order: ActionItemStatus[] = ['Pending', 'In Progress', 'Completed'];
    setMeetings((prev) =>
      prev.map((m) =>
        m.id === selectedMeeting.id
          ? {
              ...m,
              actionItems: m.actionItems.map((item) => {
                if (item.id !== actionId) return item;
                const nextStatus =
                  order[(order.indexOf(item.status) + 1) % order.length];
                return { ...item, status: nextStatus };
              }),
            }
          : m
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 text-[#0a0a0a]">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0a0a0a]">
            Meetings, Minutes & Action Items
          </h1>
          <p className="mt-1 text-sm text-neutral-500">
            Schedule club meetings, record participant attendance, document
            decisions, and assign follow-up action items.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0a0a0a] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-neutral-800"
        >
          <Plus className="h-4 w-4" />
          Schedule Meeting
        </button>
      </div>

      {/* Master-Detail Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Meeting Schedule List */}
        <div className="space-y-3 lg:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Meeting Schedule ({meetings.length})
          </h2>

          {meetings.map((mtg) => {
            const isSelected = mtg.id === selectedMeeting.id;
            return (
              <button
                key={mtg.id}
                onClick={() => setSelectedMeetingId(mtg.id)}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  isSelected
                    ? 'border-[#0a0a0a] bg-white ring-1 ring-[#0a0a0a] shadow-sm'
                    : 'border-neutral-200 bg-white hover:border-neutral-400'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-neutral-900">{mtg.title}</h3>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                      MEETING_STATUS_STYLES[mtg.status]
                    }`}
                  >
                    {mtg.status}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-neutral-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-neutral-600" />
                    <span>
                      {mtg.date} • {mtg.startTime} – {mtg.endTime}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-neutral-600" />
                    <span>{mtg.venue}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Meeting Detail, Agenda, Minutes & Action Items */}
        {selectedMeeting && (
          <div className="space-y-6 lg:col-span-8">
            {/* Overview & Agenda */}
            <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-neutral-100 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900">
                    {selectedMeeting.title}
                  </h2>
                  <p className="mt-1 text-xs text-neutral-500">
                    Organized by {selectedMeeting.organizer} •{' '}
                    {selectedMeeting.venue}
                  </p>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                    MEETING_STATUS_STYLES[selectedMeeting.status]
                  }`}
                >
                  {selectedMeeting.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Agenda */}
                <div>
                  <h3 className="mb-2.5 flex items-center gap-1.5 text-sm font-semibold text-neutral-800">
                    <ListChecks className="h-4 w-4 text-neutral-600" />
                    Meeting Agenda
                  </h3>
                  <ul className="space-y-2 text-sm text-neutral-600">
                    {selectedMeeting.agenda.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 rounded-lg bg-neutral-50 p-2.5 border border-neutral-200/70"
                      >
                        <span className="font-semibold text-neutral-600">
                          {idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Participants & Meeting Attendance */}
                <div>
                  <h3 className="mb-2.5 flex items-center gap-1.5 text-sm font-semibold text-neutral-800">
                    <Users className="h-4 w-4 text-neutral-600" />
                    Participants & Attendance (
                    {
                      selectedMeeting.participants.filter((p) => p.attended)
                        .length
                    }
                    /{selectedMeeting.participants.length})
                  </h3>
                  <div className="space-y-2">
                    {selectedMeeting.participants.map((p) => (
                      <div
                        key={p.memberId}
                        className="flex items-center justify-between rounded-lg border border-neutral-200 px-3 py-2 text-sm"
                      >
                        <div>
                          <p className="font-medium text-neutral-800">{p.name}</p>
                          <p className="text-xs text-neutral-500">{p.role}</p>
                        </div>
                        <button
                          onClick={() => handleToggleParticipant(p.memberId)}
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold transition ${
                            p.attended
                              ? 'border-[#0a0a0a] bg-[#0a0a0a] text-white'
                              : 'border-neutral-300 bg-white text-neutral-600 hover:border-[#0a0a0a]'
                          }`}
                        >
                          {p.attended ? 'Present' : 'Absent'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Minutes & Key Decisions */}
            <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
                <FileText className="h-4 w-4 text-neutral-600" />
                Meeting Minutes & Key Decisions
              </h3>

              <textarea
                rows={3}
                value={selectedMeeting.minutes}
                onChange={(e) => handleMinutesChange(e.target.value)}
                className="w-full rounded-lg border border-neutral-300 bg-neutral-50/50 p-3 text-sm text-neutral-800 focus:border-neutral-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-500/20"
              />

              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Recorded Decisions
                </p>
                <div className="space-y-1.5">
                  {selectedMeeting.decisions.map((dec, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 rounded-lg border border-neutral-200/80 bg-neutral-50/50 px-3 py-2 text-sm text-neutral-800"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-neutral-600" />
                      <span>{dec}</span>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleAddDecision}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="Add a key decision..."
                    value={newDecision}
                    onChange={(e) => setNewDecision(e.target.value)}
                    className="flex-1 rounded-lg border border-neutral-300 px-3 py-1.5 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-neutral-800"
                  >
                    Add Decision
                  </button>
                </form>
              </div>
            </div>

            {/* Action Items */}
            <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
              <h3 className="mb-3 flex items-center gap-1.5 text-sm font-semibold text-neutral-900">
                <CheckSquare className="h-4 w-4 text-neutral-600" />
                Action Items ({selectedMeeting.actionItems.length})
              </h3>

              <div className="space-y-2.5">
                {selectedMeeting.actionItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-neutral-200 bg-neutral-50/60 p-3 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-medium text-neutral-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        Assignee:{' '}
                        <span className="font-medium text-neutral-700">
                          {item.assigneeName}
                        </span>{' '}
                        • Due:{' '}
                        <span className="font-medium text-neutral-700">
                          {item.dueDate}
                        </span>
                      </p>
                    </div>

                    <button
                      onClick={() => handleCycleActionStatus(item.id)}
                      title="Click to update status"
                      className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        ACTION_STATUS_STYLES[item.status]
                      }`}
                    >
                      {item.status}
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Action Item Form */}
              <form
                onSubmit={handleAddActionItem}
                className="mt-4 grid grid-cols-1 gap-2 border-t border-neutral-100 pt-4 sm:grid-cols-12"
              >
                <input
                  type="text"
                  placeholder="New action item description..."
                  value={actionTitle}
                  onChange={(e) => setActionTitle(e.target.value)}
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none sm:col-span-5"
                />
                <input
                  type="text"
                  placeholder="Assignee name"
                  value={actionAssignee}
                  onChange={(e) => setActionAssignee(e.target.value)}
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none sm:col-span-3"
                />
                <input
                  type="date"
                  value={actionDueDate}
                  onChange={(e) => setActionDueDate(e.target.value)}
                  className="rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none sm:col-span-2"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-[#0a0a0a] px-3 py-2 text-xs font-semibold text-white hover:bg-neutral-800 sm:col-span-2"
                >
                  + Assign
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      {/* SCHEDULE MEETING MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-900/50 p-4">
          <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h3 className="text-lg font-semibold text-neutral-900">
                Schedule New Meeting
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateMeeting} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Meeting Title
                </label>
                <input
                  type="text"
                  placeholder="e.g., Sprint 2 Planning & Demo"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    Start
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-700">
                    End
                  </label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full rounded-lg border border-neutral-300 px-2.5 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Venue / Link
                </label>
                <input
                  type="text"
                  placeholder="e.g., Seminar Hall B or Google Meet"
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-neutral-700">
                  Agenda Points (one per line)
                </label>
                <textarea
                  rows={3}
                  placeholder={'Review sprint tasks\nDiscuss API integration'}
                  value={agendaText}
                  onChange={(e) => setAgendaText(e.target.value)}
                  className="w-full rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-800 focus:border-neutral-500 focus:outline-none"
                />
              </div>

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
                  Save Meeting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MeetingsPage;