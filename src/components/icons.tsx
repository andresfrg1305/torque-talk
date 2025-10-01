import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a10 10 0 0 0-3.12 19.5A10 10 0 0 0 12 2z" />
      <path d="m19.65 9.04-3.53-3.54" />
      <path d="m8.5 14.5 4-4" />
      <path d="M12 12h.01" />
    </svg>
  );
}
