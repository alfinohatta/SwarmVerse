import type { SVGProps } from 'react';

export function SwarmVarseLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>SwarmVerse Logo</title>
      <path d="M12 2l7 4.5v9L12 22l-7-6.5v-9L12 2z" />
      <path d="M12 22v-6.5" />
      <path d="M12 12l7-4.5" />
      <path d="M12 12l-7-4.5" />
      <path d="M12 12v3.5" />
      <path d="M5 7.5l7 4.5 7-4.5" />
      <path d="M19 16.5l-7-4.5-7 4.5" />
    </svg>
  );
}
