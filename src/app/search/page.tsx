import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export const metadata = {
  title: "Search - Pushtimarg",
  description: "Search the knowledge platform.",
};

export default function SearchPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background pt-16 md:pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="mb-16 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
             <Search className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-medium text-foreground mb-4 tracking-tight">Search</h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto">
            Search functionality is coming soon! This will be powered by Meilisearch for instant results across the manuscript library and concepts.
          </p>
        </div>
      </div>
    </div>
  );
}
