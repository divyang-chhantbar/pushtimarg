import Link from "next/link";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Search } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium ml-12">
          <Link href="/learn" className="transition-colors hover:text-primary text-foreground/80">Learn</Link>
          <Link href="/concepts" className="transition-colors hover:text-primary text-foreground/80">Concepts</Link>
          <Link href="/granths" className="transition-colors hover:text-primary text-foreground/80">Granths</Link>
          <Link href="/festivals" className="transition-colors hover:text-primary text-foreground/80">Festivals</Link>
          <Link href="/seva" className="transition-colors hover:text-primary text-foreground/80">Seva</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end gap-4">
          <Link href="/search" className="hidden md:flex items-center gap-2 text-sm text-muted-foreground border border-border/60 rounded-full px-4 py-1.5 cursor-pointer hover:border-primary/30 transition-all hover:bg-background shadow-sm">
            <Search className="h-4 w-4" />
            <span className="mr-8">Search Pushtimarg...</span>
            <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border border-border/40 bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100">
              <span className="text-xs">⌘</span>K
            </kbd>
          </Link>
          <Link href="/search" className="md:hidden inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9">
             <Search className="h-[1.2rem] w-[1.2rem] text-primary" />
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
