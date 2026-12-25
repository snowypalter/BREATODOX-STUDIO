import { useId } from 'react';

interface AnimatedSerpentLogoProps {
  className?: string;
  size?: 'sm' | 'lg';
}

export function AnimatedSerpentLogo({ className = '', size = 'sm' }: AnimatedSerpentLogoProps) {
  const uid = useId().replace(/:/g, '');

  if (size === 'lg') {
    const trailGradA = `serpentTrailA-${uid}`;
    const trailGradB = `serpentTrailB-${uid}`;

    return (
      <svg
        viewBox="0 0 440 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={trailGradA} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B39AE3" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#6D4EA6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6D4EA6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={trailGradB} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6D4EA6" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#B39AE3" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#B39AE3" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Outer rotating orbital ring + comet arcs + orbital motes */}
        <g className="origin-center animate-spin-slow">
          <circle
            cx="220"
            cy="220"
            r="198"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="5 11"
            opacity="0.28"
          />
          <path
            d="M 220 22 A 198 198 0 0 1 402 142"
            stroke={`url(#${trailGradA})`}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M 220 418 A 198 198 0 0 1 38 298"
            stroke={`url(#${trailGradB})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="220" cy="22" r="4.2" fill="#B39AE3" />
          <circle cx="402" cy="142" r="2.8" fill="#6D4EA6" opacity="0.85" />
          <circle cx="220" cy="418" r="4.2" fill="#B39AE3" />
          <circle cx="38" cy="298" r="2.8" fill="#6D4EA6" opacity="0.85" />
        </g>

        {/* Middle counter-rotating dashed apothecary ring */}
        <g className="origin-center animate-spin-reverse-slow">
          <circle
            cx="220"
            cy="220"
            r="164"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeDasharray="2 9"
            opacity="0.24"
          />
          <circle cx="384" cy="220" r="3" fill="#B39AE3" opacity="0.75" />
          <circle cx="56" cy="220" r="3" fill="#6D4EA6" opacity="0.65" />
        </g>

        {/* Inner subtle halo ring */}
        <circle
          cx="220"
          cy="220"
          r="134"
          stroke="currentColor"
          strokeWidth="0.9"
          opacity="0.14"
        />

        {/* Central Apothecary Chalice / Staff Axis */}
        <path
          d="M220 74 V366"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.25"
        />
        <path
          d="M196 108 H244 L232 134 H208 Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
          opacity="0.22"
        />

        {/* Primary Flowing Pharmaceutical Serpent */}
        <path
          d="M174 126 C248 134, 265 178, 214 206 C164 234, 158 274, 224 298 C268 315, 256 350, 206 358"
          stroke="#6D4EA6"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-serpent-flow dark:stroke-[#B39AE3]"
        />
        {/* Secondary Lavender Serpent Ribbon */}
        <path
          d="M262 136 C196 152, 174 188, 222 220 C270 250, 270 288, 212 314 C178 330, 188 352, 226 360"
          stroke="#B39AE3"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.58"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Orbital outer dashed ring + tiny particle */}
      <g className="origin-center animate-spin-slow">
        <circle
          cx="18"
          cy="18"
          r="15.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeDasharray="4 4.5"
          opacity="0.48"
        />
        <circle cx="18" cy="2.5" r="1.5" fill="#B39AE3" />
      </g>

      {/* Staff axis */}
      <path
        d="M18 7.5 V28.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.42"
      />

      {/* Secondary soft coil */}
      <path
        d="M23 12.5 C15 14, 14 17.5, 18 19.5 C22.5 21.5, 22 25.5, 16 27"
        stroke="#B39AE3"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Flowing primary snake curve */}
      <path
        d="M12.5 11.5 C22 12, 24 16.5, 18 19 C12 21.5, 13 26, 20.5 27.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="animate-serpent-flow"
      />

      {/* Sculpted serpent head dot */}
      <circle cx="12.5" cy="11.5" r="2.1" fill="currentColor" />
    </svg>
  );
}
