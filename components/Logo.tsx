export default function Logo({ size = 40, textColor = 'white' }: { size?: number; textColor?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      {/* SVG Logo mark: Chemistry flask + NZ leaf motif */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Zealand Chemicals logo"
      >
        {/* Circular background */}
        <circle cx="40" cy="40" r="38" fill="#B45309" stroke="#FCD34D" strokeWidth="2.5" />

        {/* Flask body */}
        <path
          d="M30 18 L30 38 L18 58 Q16 62 20 64 L60 64 Q64 62 62 58 L50 38 L50 18 Z"
          fill="#FEF3C7"
          opacity="0.95"
        />
        {/* Flask neck top line */}
        <rect x="27" y="16" width="26" height="4" rx="2" fill="#FDE68A" />

        {/* Liquid inside flask */}
        <path
          d="M22 54 Q20 58 20 60 L60 60 Q60 58 58 54 L46 38 L46 38 L34 38 Z"
          fill="#F59E0B"
          opacity="0.85"
        />
        {/* Bubbles in liquid */}
        <circle cx="32" cy="52" r="3" fill="white" opacity="0.5" />
        <circle cx="42" cy="56" r="2" fill="white" opacity="0.4" />
        <circle cx="50" cy="50" r="2.5" fill="white" opacity="0.4" />

        {/* NZ fern leaf accent */}
        <path
          d="M38 42 Q34 36 36 30 Q38 36 42 34 Q40 38 44 36 Q42 40 38 42Z"
          fill="#065F46"
          opacity="0.9"
        />
      </svg>

      {/* Wordmark */}
      <div className="leading-tight">
        <div
          className="font-black tracking-tight"
          style={{ color: textColor, fontSize: size * 0.45, lineHeight: 1.1 }}
        >
          ZEALAND
        </div>
        <div
          className="font-semibold tracking-widest uppercase"
          style={{ color: textColor, fontSize: size * 0.22, opacity: 0.85, letterSpacing: '0.15em' }}
        >
          Chemicals
        </div>
      </div>
    </div>
  )
}
