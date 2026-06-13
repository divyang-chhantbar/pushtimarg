import { Search, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden w-full pt-20 md:pt-32 pb-24 md:pb-40 flex flex-col items-center text-center">
      {/* Background oversized watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] dark:opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <svg
          viewBox="0 0 24 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[800px] h-[1200px] text-primary"
        >
          <path d="M7 6v14a5 5 0 0 0 10 0V6" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" />
          <circle cx="12" cy="18" r="1.5" fill="currentColor" />
        </svg>
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-5xl flex flex-col items-center">
        <div className="mb-12 flex flex-col items-center justify-center text-primary w-full max-w-[320px]">
          <svg className="w-10 h-10 mb-5 opacity-90 text-primary" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22Z" fillOpacity="0.1" stroke="currentColor" strokeWidth="1"/>
            <path d="M12 22C12 22 16 18 16 12C16 6 12 2 12 2C12 2 8 6 8 12C8 18 12 22 12 22Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M12 22C12 22 13 18 13 12C13 6 12 2 12 2C12 2 11 6 11 12C11 18 12 22 12 22Z" fill="currentColor"/>
          </svg>
          <div className="flex items-center gap-6 w-full">
             <div className="h-[1px] bg-primary/40 flex-1"></div>
             <span className="text-2xl md:text-3xl font-heading tracking-wide">श्रीकृष्ण: शरणं मम</span>
             <div className="h-[1px] bg-primary/40 flex-1"></div>
          </div>
        </div>
        
        <h1 className="font-heading text-6xl md:text-7xl lg:text-[5.5rem] font-medium tracking-tight text-foreground mb-8 leading-[1.05]">
          Ancient Grace.<br />
          Living Tradition.<br />
          Timeless Wisdom.
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          The most trusted digital destination for learning Pushtimarg. Explore authentic teachings, structured learning paths, and a beautiful manuscript library.
        </p>

        <div className="w-full max-w-2xl mb-14 relative group">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <div className="relative flex items-center w-full bg-background border border-border hover:border-primary/30 rounded-2xl p-2 shadow-sm transition-all">
            <Search className="w-6 h-6 text-muted-foreground ml-3" />
            <input 
              type="text" 
              placeholder="Search Pushtimarg... (e.g. Meaning of Seva)" 
              className="flex-1 bg-transparent border-none outline-none px-4 py-3 md:py-4 text-lg text-foreground placeholder:text-muted-foreground/70"
            />
            <button className="hidden sm:flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-xl font-medium transition-colors">
              Search
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link href="/learn" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-foreground text-background hover:bg-foreground/90 px-8 py-4 rounded-full font-medium transition-all text-lg">
            Begin Learning
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/granths" className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent text-foreground border border-border hover:border-foreground/30 hover:bg-muted px-8 py-4 rounded-full font-medium transition-all text-lg">
            <BookOpen className="w-5 h-5 text-primary" />
            Explore Granths
          </Link>
        </div>
      </div>
    </section>
  );
}
