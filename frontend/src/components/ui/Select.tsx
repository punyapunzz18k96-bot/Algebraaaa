
import type { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { label: string; value: string }[];
}

export default function Select({
  label,
  error,
  options,
  className = '',
  id,
  ...props
}: SelectProps) {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium mb-1">
          {label}
        </label>
      )}

      <select
        id={id}
        className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0a0a0a] outline-none transition focus:border-[#0a0a0a] focus:ring-2 focus:ring-[#0a0a0a]/15 ${
          error ? 'border-[#0a0a0a] ring-1 ring-[#0a0a0a]/20' : 'border-neutral-300'
        } ${className}`}
        {...props}
      >
        <option value="">Select an option</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p className="mt-1 text-xs font-medium text-[#0a0a0a]">{error}</p>
      )}
    </div>
  );
}
