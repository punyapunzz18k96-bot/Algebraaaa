
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default';
}

export default function Badge({
  children,
  variant = 'default',
}: BadgeProps) {
  const variants = {
    success: 'bg-[#0a0a0a] text-white border border-[#0a0a0a]',
    warning: 'bg-neutral-200 text-neutral-900 border border-neutral-300',
    danger: 'bg-white text-[#0a0a0a] border-2 border-[#0a0a0a] font-bold',
    info: 'bg-neutral-100 text-neutral-800 border border-neutral-300',
    default: 'bg-neutral-100 text-neutral-700 border border-neutral-200',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
