import type { SVGProps } from "react";

/** Brand mark: a minimal bow, drawn with the current text color. */
export function BowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M14.2 15.2C11.5 11 6.6 8.2 4.6 10.2c-1.9 1.9-.6 7.6 3.2 8.3 2.4.4 4.6-1.3 6.4-2.6" />
      <path d="M17.8 15.2C20.5 11 25.4 8.2 27.4 10.2c1.9 1.9.6 7.6-3.2 8.3-2.4.4-4.6-1.3-6.4-2.6" />
      <path d="M14.6 17.6 11 25.4l3.2-.9 1.2 2.2" />
      <path d="M17.4 17.6l3.6 7.8-3.2-.9-1.2 2.2" />
      <rect x="13.8" y="13.6" width="4.4" height="4.6" rx="1.6" />
    </svg>
  );
}
