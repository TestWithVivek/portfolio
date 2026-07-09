type IllustrationProps = {
  className?: string;
};

/** Abstract node-and-path motif — evokes automated test flows / pipelines. */
export function FlowIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 480 480"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="flow-stroke" x1="0" y1="0" x2="480" y2="480" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.5" />
          <stop offset="55%" stopColor="#FBBF24" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <path
        d="M40 360 C 120 360, 120 260, 200 260 S 280 140, 360 140"
        stroke="url(#flow-stroke)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M60 120 C 140 120, 140 220, 220 220 S 300 340, 420 340"
        stroke="url(#flow-stroke)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M20 220 C 100 200, 160 320, 260 300 S 380 220, 450 220"
        stroke="url(#flow-stroke)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      {[
        [40, 360],
        [200, 260],
        [360, 140],
        [60, 120],
        [220, 220],
        [420, 340],
        [450, 220]
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#67E8F9" fillOpacity="0.55" />
      ))}
    </svg>
  );
}

/** Concentric arcs motif — evokes coverage / quality radar. */
export function OrbitIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="orbit-stroke" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="180" stroke="url(#orbit-stroke)" strokeWidth="1" />
      <circle cx="200" cy="200" r="130" stroke="url(#orbit-stroke)" strokeWidth="1" opacity="0.75" />
      <circle cx="200" cy="200" r="80" stroke="url(#orbit-stroke)" strokeWidth="1" opacity="0.5" />
      <circle cx="200" cy="20" r="3.5" fill="#67E8F9" fillOpacity="0.7" />
      <circle cx="330" cy="270" r="3" fill="#FBBF24" fillOpacity="0.6" />
      <circle cx="90" cy="290" r="2.5" fill="#22D3EE" fillOpacity="0.5" />
    </svg>
  );
}

/** Faceted mesh motif — subtle depth accent for large panels. */
export function MeshIllustration({ className }: IllustrationProps) {
  return (
    <svg viewBox="0 0 520 320" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="mesh-stroke" x1="0" y1="0" x2="520" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <g stroke="url(#mesh-stroke)" strokeWidth="1">
        <path d="M0 60 L120 10 L260 70 L400 20 L520 80" />
        <path d="M0 160 L140 110 L280 170 L420 120 L520 170" />
        <path d="M0 260 L120 210 L260 270 L400 220 L520 270" />
        <path d="M120 10 L140 110 L120 210" />
        <path d="M260 70 L280 170 L260 270" />
        <path d="M400 20 L420 120 L400 220" />
      </g>
    </svg>
  );
}
