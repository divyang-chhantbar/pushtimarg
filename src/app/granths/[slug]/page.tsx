import { ArrowLeft, Bookmark, Share2, Type, Volume2 } from "lucide-react";
import Link from "next/link";
import { ReadingSidebar } from "@/components/reading-sidebar";
import { VerseBlock } from "@/components/verse-block";
import { notFound } from "next/navigation";
import { granthsData } from "@/lib/data/granths";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const granth = granthsData[resolvedParams.slug];
  if (!granth) return { title: "Granth Not Found" };
  return { title: `${granth.title} - Pushtimarg Manuscript Library` };
}

export default async function GranthReadingPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const granth = granthsData[resolvedParams.slug];

  if (!granth) {
    notFound();
  }
  
  const title = granth.title;
  const author = granth.author;
  const versesData = granth.verses;
  
  return (
    <div className="flex w-full min-h-screen bg-background">
      {/* Left Sidebar - Table of Contents */}
      <ReadingSidebar title={title} totalVerses={granth.totalVerses} />
      
      {/* Center - Main Content */}
      <main className="flex-1 max-w-4xl mx-auto px-6 sm:px-10 py-12 md:py-24 overflow-y-auto scroll-smooth">
        <div className="mb-20">
          <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Library
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <h1 className="font-heading text-6xl md:text-7xl font-medium text-foreground tracking-tight">{title}</h1>
            <div className="flex items-center gap-5 text-muted-foreground pb-2">
              <button className="hover:text-primary transition-colors" title="Listen to Audio"><Volume2 className="w-5 h-5" /></button>
              <button className="hover:text-primary transition-colors" title="Adjust Typography"><Type className="w-5 h-5" /></button>
              <button className="hover:text-primary transition-colors" title="Bookmark"><Bookmark className="w-5 h-5" /></button>
              <button className="hover:text-primary transition-colors" title="Share"><Share2 className="w-5 h-5" /></button>
            </div>
          </div>
          <p className="text-xl text-primary font-medium tracking-wide">By {author}</p>
        </div>
        
        <div className="space-y-32">
          {versesData.map((verse) => (
            <VerseBlock 
              key={verse.verseNumber}
              verseNumber={verse.verseNumber}
              original={verse.original}
              translation={verse.translation}
              meaning={verse.meaning}
              commentary={verse.commentary}
            />
          ))}
        </div>
        
        <div className="mt-32 pt-16 border-t border-border/40 text-center pb-24 flex flex-col items-center">
           <div className="w-12 h-12 rounded-full border border-primary/20 bg-primary/5 flex items-center justify-center mb-4">
             <div className="w-2 h-2 rounded-full bg-primary" />
           </div>
          <p className="text-muted-foreground tracking-widest uppercase text-sm font-medium">End of {title}</p>
        </div>
      </main>
      
      {/* Right Sidebar - References & Related (Hidden on mobile/tablet) */}
      <aside className="hidden xl:block w-80 border-l border-border/40 bg-card overflow-y-auto p-8 sticky top-16 h-[calc(100vh-4rem)]">
        <h4 className="font-medium text-xs tracking-widest uppercase text-primary mb-6 flex items-center">
          <span className="w-4 h-px bg-primary mr-3"></span>
          Related Concepts
        </h4>
        <div className="space-y-6 mb-16">
          <Link href="/concepts/pushti" className="block group">
            <h5 className="font-medium text-foreground group-hover:text-primary transition-colors text-lg mb-1">Pushti (Grace)</h5>
            <p className="text-sm text-muted-foreground leading-relaxed">Understanding the role of divine grace in this context.</p>
          </Link>
          <Link href="/concepts/bhakti" className="block group">
            <h5 className="font-medium text-foreground group-hover:text-primary transition-colors text-lg mb-1">Bhakti (Devotion)</h5>
            <p className="text-sm text-muted-foreground leading-relaxed">The stages of love described in the verses.</p>
          </Link>
        </div>
        
        <h4 className="font-medium text-xs tracking-widest uppercase text-primary mb-6 flex items-center">
          <span className="w-4 h-px bg-primary mr-3"></span>
          References
        </h4>
        <div className="space-y-4 text-sm text-muted-foreground bg-background rounded-xl p-5 border border-border">
          <p className="flex items-start">
            <span className="text-primary mr-2">•</span> 
            <span>Shri Subodhini Ji, Canto 10, Chapter 22</span>
          </p>
          <p className="flex items-start">
            <span className="text-primary mr-2">•</span> 
            <span>Brahmavaivarta Purana</span>
          </p>
        </div>
      </aside>
    </div>
  );
}
