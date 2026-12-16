import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { errorMessage } from '../utils/taskHelpers';
import type { NewComment } from '../types';

interface CommentFormProps {
  onSubmit: (input: NewComment) => Promise<void>;
  busy?: boolean;
  currentUserName: string;
}

export default function CommentForm({
  onSubmit,
  busy = false,
  currentUserName,
}: CommentFormProps) {
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!body.trim()) return;

    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ author: currentUserName, body });
      setBody('');
    } catch (reason: unknown) {
      setError(errorMessage(reason));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <p className="text-xs text-slate-500">
        Posting as <span className="font-semibold text-slate-700">{currentUserName}</span>
      </p>
      <textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
        rows={2}
        aria-label="Comment"
        placeholder="Write a comment..."
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
      />
      {error && <p className="text-xs text-rose-600">{error}</p>}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting || busy || !body.trim()}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Posting...' : 'Comment'}
        </button>
      </div>
    </form>
  );
}
