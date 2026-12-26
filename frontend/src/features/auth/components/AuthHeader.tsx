import { Lock } from 'lucide-react';
import ipdcLogo from '../../../assets/ipdc-logo.jpg';

/** Shared top header bar for auth pages displaying only the IPDC logo and portal badge. */
export default function AuthHeader() {
  return (
    <header className="ipdc-signin-header">
      <div className="ipdc-header-brand">
        <div className="h-9 w-9 overflow-hidden rounded-lg border border-neutral-900 bg-white">
          <img
            src={ipdcLogo}
            alt="IPDC"
            className="h-full w-full scale-125 object-cover object-center mix-blend-multiply"
          />
        </div>
      </div>

      <span className="ipdc-secure-pill">
        <Lock className="h-3.5 w-3.5" />
        Secure Portal
      </span>
    </header>
  );
}
