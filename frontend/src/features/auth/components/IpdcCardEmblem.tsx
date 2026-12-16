import ipdcLogo from '../../../assets/ipdc-logo.jpg';
import ipdcLogoOrange from '../../../assets/ipdc-logo-orange.png';

interface EmblemPrism {
  className: string;
  isTagline?: boolean;
}

const EMBLEM_PRISMS: readonly EmblemPrism[] = [
  { className: 'ipdc-prism-1' },
  { className: 'ipdc-prism-2' },
  { className: 'ipdc-prism-3' },
  { className: 'ipdc-prism-4' },
  { className: 'ipdc-prism-tag', isTagline: true },
];

const PRISM_LOGO_FACES = [
  { faceClass: 'ipdc-prism-face-front', src: ipdcLogo, isFront: true },
  { faceClass: 'ipdc-prism-face-bottom', src: ipdcLogoOrange, isFront: false },
  { faceClass: 'ipdc-prism-face-back', src: ipdcLogoOrange, isFront: false },
  { faceClass: 'ipdc-prism-face-top', src: ipdcLogoOrange, isFront: false },
] as const;

/**
 * Renders the circular IPDC card logo as 3D rectangular flip-prisms per
 * character (I, P, D, C, and the tagline). All four longitudinal faces carry
 * the IPDC logo and flip smoothly upward one by one on hover.
 */
export default function IpdcCardEmblem() {
  return (
    <div className="ipdc-card-emblem">
      <div className="ipdc-emblem-stage" role="img" aria-label="IPDC Logo">
        {EMBLEM_PRISMS.map(({ className, isTagline }) => (
          <div
            key={className}
            className={`ipdc-prism ${className}`}
            aria-hidden="true"
          >
            {PRISM_LOGO_FACES.map(({ faceClass, src, isFront }) => (
              <div key={faceClass} className={`ipdc-prism-face ${faceClass}`}>
                <img
                  src={src}
                  alt=""
                  className={`ipdc-prism-img ${isFront ? 'ipdc-prism-img-front' : ''} ${
                    isTagline ? 'ipdc-prism-img-tag' : ''
                  }`}
                  draggable={false}
                />
              </div>
            ))}
            <div className="ipdc-prism-cap ipdc-prism-cap-left" />
            <div className="ipdc-prism-cap ipdc-prism-cap-right" />
          </div>
        ))}
      </div>
    </div>
  );
}
