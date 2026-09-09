import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function GlobeIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
    </svg>
  );
}

export function CartIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.5L20.5 8H6" />
      <circle cx="10" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
    </svg>
  );
}

export function BotIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <path d="M12 4v4M8 14h.01M16 14h.01M9.5 17.5h5" />
      <path d="M2 12v3M22 12v3" />
    </svg>
  );
}

export function CrmIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M8 4v16M11.5 12.5h6M11.5 16h4" />
    </svg>
  );
}

export function MobileIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="6" y="2.5" width="12" height="19" rx="3" />
      <path d="M10.5 5.5h3M12 18.2h.01" />
    </svg>
  );
}

export function TelegramIcon(p: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M21.9 4.3 18.8 19c-.2 1-.9 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.8 8.8-8c.4-.3-.1-.5-.6-.2L6.7 12.8l-4.7-1.5c-1-.3-1-1 .2-1.5l18.4-7.1c.8-.3 1.6.2 1.3 1.6Z" />
    </svg>
  );
}

export function PhoneIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M4.5 3.5h3.2l1.6 4-2 1.5a12 12 0 0 0 5.7 5.7l1.5-2 4 1.6v3.2c0 .9-.7 1.6-1.6 1.5C9.4 18.4 5.6 14.6 3 5.1c-.1-.9.6-1.6 1.5-1.6Z" />
    </svg>
  );
}

export function MailIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </svg>
  );
}

export function CheckIcon(p: P) {
  return (
    <svg {...base} strokeWidth={2.4} {...p}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function ArrowIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <path d="M4 12h15m-5.5-6 6 6-6 6" />
    </svg>
  );
}

export function ClockIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.3l3.3 2" />
    </svg>
  );
}

export function TeamIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0M16 5.2a3.2 3.2 0 0 1 0 5.9M17.5 13.6A6.2 6.2 0 0 1 21.2 20" />
    </svg>
  );
}

export function WalletIcon(p: P) {
  return (
    <svg {...base} {...p}>
      <rect x="3" y="6" width="18" height="13" rx="2.5" />
      <path d="M3 10h18M16.5 14.5h.01" />
    </svg>
  );
}

const map = {
  globe: GlobeIcon,
  cart: CartIcon,
  bot: BotIcon,
  crm: CrmIcon,
  mobile: MobileIcon,
} as const;

export function ServiceIcon({ name, ...rest }: { name: string } & P) {
  const C = map[name as keyof typeof map] ?? GlobeIcon;
  return <C {...rest} />;
}
