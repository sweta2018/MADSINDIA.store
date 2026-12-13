import React from "react";

interface MadsLogoProps {
  size?: number;
  inverted?: boolean;
  showWordmark?: boolean;
}

export function MadsLogo({
  size = 34,
  inverted = false,
  showWordmark = true,
}: MadsLogoProps) {
  const frameFill = inverted ? "#F7F6F2" : "#111318";
  const strokeColor = inverted ? "#111318" : "#F7F6F2";
  const textColor = inverted ? "#F7F6F2" : "#111318";

  return (
    <span className="mads-brand" style={{ color: textColor }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="10" fill={frameFill} />
        <path
          d="M9.5 29V12.5L20 22.5L30.5 12.5V29"
          stroke={strokeColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M20 10.5L23.4 13.9L20 17.3L16.6 13.9L20 10.5Z" fill="#10B981" />
        <circle cx="9.5" cy="29" r="2" fill="#3B82F6" />
        <circle cx="30.5" cy="29" r="2" fill="#10B981" />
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
