import { MessageCircle } from 'lucide-react';
import { formatDateTime } from '../utils/taskHelpers';
import type { TaskComment } from '../types';

export default function CommentList({ comments }: { comments: TaskComment[] }) {
  if (comments.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-neutral-200 bg-neutral-50 p-4 text-center">
        <MessageCircle className="mx-auto h-5 w-5 text-neutral-400" />
        <p className="mt-2 text-sm text-neutral-500">No comments yet. Start the conversation.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {comments.map((comment) => (
        <li key={comment.comment_id} className="rounded-lg border border-neutral-200 bg-white p-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-[#0a0a0a]">{comment.author}</span>
            <span className="text-xs text-neutral-400">{formatDateTime(comment.created_at)}</span>
          </div>
          <p className="mt-1 whitespace-pre-wrap text-sm text-neutral-600">{comment.body}</p>
        </li>
      ))}
    </ul>
  );
}
