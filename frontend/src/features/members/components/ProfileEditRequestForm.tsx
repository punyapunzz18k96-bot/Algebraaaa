import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';

interface ProfileEditRequestFormProps {
  currentDepartment: string;
  currentPhone: string;
  onClose: () => void;
}

export default function ProfileEditRequestForm({
  currentDepartment,
  currentPhone,
  onClose,
}: ProfileEditRequestFormProps) {
  const [department, setDepartment] = useState(currentDepartment);
  const [phone, setPhone] = useState(currentPhone);
  const [reason, setReason] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!department.trim() || department.trim().length > 100) {
      setError('Department is required (maximum 100 characters).');
      return;
    }
    if (phone.trim().length > 20 || !/^\+?[0-9\s-]{10,15}$/.test(phone.trim())) {
      setError('Enter a valid 10-digit phone number.');
      return;
    }
    if (!reason.trim() || reason.trim().length > 500) {
      setError('Please provide a brief reason (maximum 500 characters).');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-5 text-neutral-900">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-neutral-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-bold">Profile Edit Request Submitted</h4>
            <p className="text-xs text-neutral-700 mt-1">
              Your requested changes have been queued for Admin/Coordinator verification.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 px-3 py-1.5 bg-[#0a0a0a] hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-neutral-200 shadow-sm p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
        <div>
          <h3 className="text-base font-bold text-neutral-900">Request Profile Update</h3>
          <p className="text-xs text-neutral-500">Submit changes for club record approval</p>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-neutral-50 border border-neutral-200 text-neutral-700 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-neutral-700 mb-1">Department</label>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            maxLength={100}
            className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-neutral-700 mb-1">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={20}
            className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-neutral-700 mb-1">Reason for Update</label>
        <textarea
          rows={2}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={500}
          placeholder="e.g., Updated primary contact number"
          className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-500"
        />
      </div>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-medium text-neutral-600 hover:bg-neutral-100 rounded-lg cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0a0a0a] hover:bg-neutral-800 text-white text-xs font-semibold rounded-lg cursor-pointer"
        >
          <Send className="w-3.5 h-3.5" />
          Submit Request
        </button>
      </div>
    </form>
  );
}