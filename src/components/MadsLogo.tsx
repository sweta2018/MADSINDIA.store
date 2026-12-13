import React, { useId } from "react";

interface MadsLogoProps {
  size?: number;
  showWordmark?: boolean;
}

export function MadsLogo({ size = 34, showWordmark = true }: MadsLogoProps) {
  const gradId = useId();

  return (
    <span className="mads-brand">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={gradId}
            x1="4"
            y1="36"
            x2="36"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#5a9129" />
            <stop offset="50%" stopColor="#a8d15f" />
            <stop offset="100%" stopColor="#5dc988" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="10" fill="#131614" />
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="9.25"
          stroke={`url(#${gradId})`}
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <path
          d="M9.5 29V12.5L20 22.5L30.5 12.5V29"
          stroke="#F4F6F4"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 10.5L23.4 13.9L20 17.3L16.6 13.9L20 10.5Z"
          fill={`url(#${gradId})`}
        />
        <circle cx="9.5" cy="29" r="2" fill="#a8d15f" />
        <circle cx="30.5" cy="29" r="2" fill="#5dc988" />
      </svg>
      {showWordmark && (
        <span className="mads-wordmark">
          <strong>MADS</strong>
          <small>INDIA</small>
        </span>
      )}
    </span>
  );
}
