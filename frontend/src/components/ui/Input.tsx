
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium mb-1">
          {label}
        </label>
      )}

      <input
        id={id}
        className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0a0a0a] outline-none transition focus:border-[#0a0a0a] focus:ring-2 focus:ring-[#0a0a0a]/15 ${
          error ? 'border-[#0a0a0a] ring-1 ring-[#0a0a0a]/20' : 'border-neutral-300'
        } ${className}`}
        {...props}
      />

      {error && (
        <p className="mt-1 text-xs font-medium text-[#0a0a0a]">{error}</p>
      )}
    </div>
  );
}
