import { cn } from "@/lib/utils";

export function RecInboxLogo({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0 text-primary", className)}
      aria-hidden
    >
      {/* Film frame */}
      <rect
        x="3"
        y="5"
        width="26"
        height="22"
        rx="4"
        className="fill-primary/15 stroke-primary"
        strokeWidth="1.75"
      />
      <circle cx="6.5" cy="8.5" r="1.1" className="fill-primary" />
      <circle cx="6.5" cy="12" r="1.1" className="fill-primary" />
      <circle cx="6.5" cy="15.5" r="1.1" className="fill-primary" />
      <circle cx="6.5" cy="19" r="1.1" className="fill-primary" />
      <circle cx="6.5" cy="22.5" r="1.1" className="fill-primary" />
      <circle cx="25.5" cy="8.5" r="1.1" className="fill-primary" />
      <circle cx="25.5" cy="12" r="1.1" className="fill-primary" />
      <circle cx="25.5" cy="15.5" r="1.1" className="fill-primary" />
      <circle cx="25.5" cy="19" r="1.1" className="fill-primary" />
      <circle cx="25.5" cy="22.5" r="1.1" className="fill-primary" />
      {/* Mail inside the frame */}
      <path
        d="M11 13.5h10a1.25 1.25 0 0 1 1.25 1.25v6.5A1.25 1.25 0 0 1 21 22.5h-10a1.25 1.25 0 0 1-1.25-1.25v-6.5A1.25 1.25 0 0 1 11 13.5Z"
        className="fill-background stroke-primary"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M11.4 14.2 16 17.35l4.6-3.15"
        className="stroke-primary"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}