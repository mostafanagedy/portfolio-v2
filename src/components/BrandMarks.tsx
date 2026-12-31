import React from "react";

interface MarkProps {
  size?: number;
  className?: string;
}

/** Gmail's multi-colour M, drawn rather than tinted, so it reads as the real mark. */
export const GmailMark = ({ size = 18, className = "" }: MarkProps) => (
  <svg
    width={size}
    height={(size * 3) / 4}
    viewBox="0 0 48 36"
    className={className}
    role="img"
    aria-label="Gmail"
  >
    <path d="M4 34h8V17.5L0 9v21a4 4 0 0 0 4 4z" fill="#4285F4" />
    <path d="M36 34h8a4 4 0 0 0 4-4V9l-12 8.5V34z" fill="#34A853" />
    <path d="M36 6v11.5L48 9V8a4.8 4.8 0 0 0-7.7-3.8L36 6z" fill="#FBBC04" />
    <path d="M12 17.5V6l12 9 12-9v11.5L24 27 12 17.5z" fill="#EA4335" />
    <path d="M0 9l12 8.5V6l-4.3-1.8A4.8 4.8 0 0 0 0 8v1z" fill="#C5221F" />
  </svg>
);
