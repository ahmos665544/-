import React from 'react';

interface KhatamProps {
  className?: string;
}

export const KhatamRosette: React.FC<KhatamProps> = ({ className = 'w-48 h-48' }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Subtle concentric octagonal Khatam Islamic geometric motif */}
    <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.6" />
    <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.6" />
    <rect
      x="42"
      y="42"
      width="116"
      height="116"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <rect
      x="42"
      y="42"
      width="116"
      height="116"
      stroke="currentColor"
      strokeWidth="0.8"
      transform="rotate(45 100 100)"
    />
    <rect
      x="62"
      y="62"
      width="76"
      height="76"
      stroke="currentColor"
      strokeWidth="0.6"
    />
    <rect
      x="62"
      y="62"
      width="76"
      height="76"
      stroke="currentColor"
      strokeWidth="0.6"
      transform="rotate(45 100 100)"
    />
    <circle cx="100" cy="100" r="18" stroke="currentColor" strokeWidth="0.8" />
    <circle cx="100" cy="100" r="4" fill="currentColor" opacity="0.5" />
  </svg>
);

interface ProgressRingProps {
  progress: number; // 0..1
  size?: number;
  strokeWidth?: number;
  label?: string;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  progress,
  size = 56,
  strokeWidth = 3.5,
  label,
}) => {
  const clamped = Math.max(0, Math.min(1, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped);

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#DFDBD0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#144E3B"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-300 ease-out"
        />
      </svg>
      {label !== undefined && (
        <span className="absolute text-xs font-semibold tabular-nums text-[#171917]">
          {label}
        </span>
      )}
    </div>
  );
};
