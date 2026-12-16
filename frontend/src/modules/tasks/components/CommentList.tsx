import { MessageCircle } from 'lucide-react';
import { formatDateTime } from '../utils/taskHelpers';
import type { TaskComment } from '../types';

export default function CommentList({ comments }: { comments: TaskComment[] }) {
  if (comments.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4 text-center">
        <MessageCircle className="mx-auto h-5 w-5 text-slate-400" />
        <p className="mt-2 text-sm text-slate-500">No comments yet. Start the conversation.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {comments.map((comment) => (
        <li key={comment.comment_id} className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-800">{comment.author}</span>
            <span className="text-xs text-slate-400">{formatDateTime(comment.created_at)}</span>
          </div>
          <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{comment.body}</p>
        </li>
      ))}
    </ul>
  );
}
