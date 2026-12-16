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
    if (body.length > 2000) {
      setError('Comments are limited to 2000 characters.');
      return;
    }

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
      <p className="text-xs text-neutral-500">
        Posting as <span className="font-semibold text-[#0a0a0a]">{currentUserName}</span>
      </p>
      <textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
        rows={2}
        maxLength={2000}
        aria-label="Comment"
        placeholder="Write a comment..."
        className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm text-[#0a0a0a] outline-none focus:border-[#0a0a0a] focus:ring-2 focus:ring-[#0a0a0a]/15"
      />
      {error && <p className="text-xs font-medium text-[#0a0a0a]">{error}</p>}
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting || busy || !body.trim()}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0a0a0a] px-3 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300"
        >
          <Send className="h-4 w-4" />
          {submitting ? 'Posting...' : 'Comment'}
        </button>
      </div>
    </form>
  );
}
