import type { SVGProps } from 'react';

// Routebook's mark (routebook: src/components/app/Mark.tsx): an open book,
// a rust route across both pages, ink start dot, rust destination dot.
const SvgLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={23}
    height={19}
    viewBox="4 5.5 24 20.5"
    aria-hidden="true"
    {...props}
  >
    <g fill="var(--zen-surface)" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round">
      <path d="M16 9C13.2 7.2 9 6.2 4.8 6.4V21.4c4.2-.2 8.4 1.2 11.2 3.8Z" />
      <path d="M16 9c2.8-1.8 7-2.8 11.2-2.6V21.4c-4.2-.2-8.4 1.2-11.2 3.8Z" />
    </g>
    <path d="M8.5 19C12.5 19 18.5 11.5 24 11.5" fill="none" stroke="var(--rb-accent)" strokeWidth={2} strokeLinecap="round" />
    <circle cx={8.5} cy={19} r={1.5} fill="currentColor" />
    <circle cx={24} cy={11.5} r={1.9} fill="var(--rb-accent)" />
  </svg>
);
export default SvgLogo;
