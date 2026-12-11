import ipdcLogo from '../../assets/ipdc-logo.jpg';

interface IpdcBrandProps {
  variant?: 'hero' | 'compact' | 'sidebar';
  className?: string;
}

export default function IpdcBrand({
  variant = 'compact',
  className = '',
}: IpdcBrandProps) {
  if (variant === 'hero') {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm">
          <img
            src={ipdcLogo}
            alt="IPDC — Depth Creates Advantage"
            className="h-44 w-44 object-cover object-center mix-blend-multiply sm:h-52 sm:w-52"
          />
        </div>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-neutral-800 bg-white p-0.5">
          <img
            src={ipdcLogo}
            alt="IPDC Logo"
            className="h-full w-full scale-125 object-cover object-center"
          />
        </div>
        <div className="min-w-0">
          <h1 className="font-display text-base font-bold tracking-[0.12em] text-white leading-none">
            IPDC
          </h1>
          <p className="mt-1 truncate text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Depth Creates Advantage
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-neutral-900 bg-white">
        <img
          src={ipdcLogo}
          alt="IPDC Logo"
          className="h-full w-full scale-125 object-cover object-center mix-blend-multiply"
        />
      </div>
      <div className="leading-none">
        <span className="font-display block text-base font-bold tracking-[0.14em] text-neutral-950">
          IPDC
        </span>
        <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[0.22em] text-neutral-500">
          Depth Creates Advantage
        </span>
      </div>
    </div>
  );
}
