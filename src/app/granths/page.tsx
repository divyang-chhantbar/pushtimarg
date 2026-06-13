import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GranthCard } from "@/components/granth-card";
import { granthsData } from "@/lib/data/granths";

export const metadata = {
  title: "Manuscript Library - Pushtimarg",
  description: "Explore the foundational Shodash Granths and other sacred manuscripts.",
};

export default function GranthsPage() {
  const granths = Object.values(granthsData);

  return (
    <div className="flex flex-col w-full min-h-screen bg-background pt-16 md:pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="mb-16 max-w-3xl">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-foreground mb-6 tracking-tight">Manuscript Library</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Explore the foundational texts with authentic translations, meaning, and profound commentary.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {granths.map((granth) => (
            <GranthCard 
              key={granth.id}
              title={granth.title}
              author={granth.author}
              verses={granth.totalVerses}
              href={`/granths/${granth.id}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
