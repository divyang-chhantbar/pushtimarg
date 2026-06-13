import { cn } from "@/lib/utils";
import Link from "next/link";

interface LogoProps {
  className?: string;
  href?: string;
}

export function Logo({ className, href = "/" }: LogoProps) {
  return (
    <Link 
      href={href}
      className={cn("flex items-center font-heading text-2xl font-medium tracking-wide text-primary transition-opacity hover:opacity-80", className)}
    >
      <span>P</span>
      <span className="relative flex items-center justify-center mx-[2px]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-[0.75em] w-auto text-primary translate-y-[0.08em]"
        >
          {/* U shape without dot */}
          <path d="M5 2v10a7 7 0 0 0 14 0V2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
      <span>SHTIMARG</span>
    </Link>
  );
}
