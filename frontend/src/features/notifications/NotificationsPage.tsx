import React, { useEffect, useMemo, useState } from 'react';
import {
  Bell,
  Calendar,
  CheckCheck,
  FileCheck2,
  FileText,
  Megaphone,
  UserCheck,
} from 'lucide-react';
import type {
  ClubNotification,
  NotificationCategory,
} from './notifications.types';
import { notificationService } from '../../services/notificationService';

const CATEGORY_BADGES: Record<NotificationCategory, string> = {
  Attendance: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Leave: 'bg-amber-50 text-amber-700 border-amber-200',
  Meeting: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Document: 'bg-slate-100 text-slate-700 border-slate-200',
  Announcement: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<ClubNotification[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'UNREAD'>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    notificationService.getNotifications().then((data) => {
      setNotifications(data);
      setLoading(false);
    });
  }, []);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  const visibleNotifications = useMemo(() => {
    if (filter === 'UNREAD') {
      return notifications.filter((n) => !n.isRead);
    }
    return notifications;
  }, [notifications, filter]);

  const handleMarkRead = async (id: string) => {
    await notificationService.markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllRead = async () => {
    await notificationService.markAllAsRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const renderCategoryIcon = (category: NotificationCategory) => {
    switch (category) {
      case 'Attendance':
        return <UserCheck className="h-4 w-4 text-emerald-600" />;
      case 'Leave':
        return <FileCheck2 className="h-4 w-4 text-amber-600" />;
      case 'Meeting':
        return <Calendar className="h-4 w-4 text-indigo-600" />;
      case 'Document':
        return <FileText className="h-4 w-4 text-slate-600" />;
      case 'Announcement':
        return <Megaphone className="h-4 w-4 text-rose-600" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-800">
      {/* Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold text-slate-900">
              Notification Centre
            </h1>
            {unreadCount > 0 && (
              <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-semibold text-white">
                {unreadCount} Unread
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Stay updated on attendance alerts, leave approvals, meeting action
            items, and club notices.
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck className="h-4 w-4 text-indigo-600" />
          Mark all as read
        </button>
      </div>

      {/* Filter Pills */}
      <div className="mb-5 flex gap-2">
        <button
          onClick={() => setFilter('ALL')}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
            filter === 'ALL'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          All ({notifications.length})
        </button>
        <button
          onClick={() => setFilter('UNREAD')}
          className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
            filter === 'UNREAD'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          Unread ({unreadCount})
        </button>
      </div>

      {/* Notification List */}
      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
          Loading notifications...
        </div>
      ) : visibleNotifications.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <Bell className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm font-medium text-slate-700">
            You are all caught up!
          </p>
          <p className="text-xs text-slate-500">
            No unread notifications remaining.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleNotifications.map((item) => (
            <div
              key={item.id}
              className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition sm:flex-row sm:items-center ${
                item.isRead
                  ? 'border-slate-200 bg-white'
                  : 'border-indigo-200 bg-indigo-50/30 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 rounded-lg border border-slate-200 bg-white p-2">
                  {renderCategoryIcon(item.category)}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`text-sm ${
                        item.isRead
                          ? 'font-medium text-slate-800'
                          : 'font-bold text-slate-900'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${
                        CATEGORY_BADGES[item.category]
                      }`}
                    >
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-400">
                      {item.createdAt}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{item.message}</p>
                </div>
              </div>

              {!item.isRead && (
                <button
                  onClick={() => handleMarkRead(item.id)}
                  className="shrink-0 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-700"
                >
                  Mark read
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;