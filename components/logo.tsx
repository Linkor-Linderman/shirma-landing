import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <clipPath id="shirma-right-half">
            <rect x="12" y="2" width="10" height="20" rx="2" />
          </clipPath>
        </defs>
        {/* Outer spreadsheet cell border */}
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="3"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="1.5"
        />
        {/* Solid left half */}
        <path
          d="M5 2.75H12V21.25H5C3.75736 21.25 2.75 20.2426 2.75 19V5C2.75 3.75736 3.75736 2.75 5 2.75Z"
          fill="#0F764A"
        />
        {/* Hatched right half */}
        <g
          clipPath="url(#shirma-right-half)"
          stroke="#0F764A"
          strokeWidth="1.25"
          strokeOpacity="0.6"
        >
          <line x1="10" y1="6" x2="18" y2="-2" />
          <line x1="10" y1="11" x2="23" y2="-2" />
          <line x1="10" y1="16" x2="24" y2="2" />
          <line x1="10" y1="21" x2="24" y2="7" />
          <line x1="11" y1="25" x2="24" y2="12" />
          <line x1="16" y1="25" x2="24" y2="17" />
        </g>
        {/* Center vertical divider */}
        <line
          x1="12"
          y1="2"
          x2="12"
          y2="22"
          stroke="#111827"
          strokeWidth="1.5"
        />
      </svg>
      <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#111827]">
        Ширма
      </span>
    </span>
  );
}
