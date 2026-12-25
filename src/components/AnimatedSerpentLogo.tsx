interface AnimatedSerpentLogoProps {
  className?: string;
  size?: 'sm' | 'lg';
}

export function AnimatedSerpentLogo({ className = '', size = 'sm' }: AnimatedSerpentLogoProps) {
  if (size === 'lg') {
    return (
      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        {/* Outer rotating orbital ring */}
        <g className="origin-center animate-spin-slow">
          <circle
            cx="210"
            cy="210"
            r="188"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 10"
            opacity="0.32"
          />
          <circle cx="210" cy="22" r="4" fill="#B39AE3" opacity="0.8" />
          <circle cx="398" cy="210" r="3" fill="#6D4EA6" opacity="0.7" />
          <circle cx="210" cy="398" r="4" fill="#B39AE3" opacity="0.8" />
          <circle cx="22" cy="210" r="3" fill="#6D4EA6" opacity="0.7" />
        </g>

        {/* Inner counter-framing ring */}
        <circle
          cx="210"
          cy="210"
          r="152"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.18"
        />

        {/* Flowing Apothecary Serpent & Chalice/Staff Crest */}
        <path
          d="M210 68 V352"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.28"
        />
        <path
          d="M168 118 C240 125, 255 168, 206 196 C158 224, 152 264, 214 288 C258 305, 245 338, 198 346"
          stroke="#6D4EA6"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="animate-serpent-flow dark:stroke-[#B39AE3]"
        />
        <path
          d="M252 126 C188 142, 166 178, 214 210 C260 240, 260 278, 204 304 C170 320, 180 342, 218 350"
          stroke="#B39AE3"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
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
      <circle
        cx="18"
        cy="18"
        r="16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        className="origin-center animate-spin-slow opacity-50"
      />
      <path
        d="M18 7 V29"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M12.5 11.5 C22 12, 24 16.5, 18 19 C12 21.5, 13 26, 20.5 27.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="animate-serpent-flow"
      />
      <circle cx="12.5" cy="11.5" r="2" fill="currentColor" />
    </svg>
  );
}
