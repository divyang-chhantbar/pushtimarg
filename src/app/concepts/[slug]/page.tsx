import { notFound } from "next/navigation";
import { conceptsData } from "@/lib/data/concepts";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const concept = conceptsData[resolvedParams.slug];
  if (!concept) return { title: "Concept Not Found" };
  return { title: `${concept.title} - Pushtimarg Concepts` };
}

export default async function ConceptPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const concept = conceptsData[resolvedParams.slug];

  if (!concept) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-background pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link href="/concepts" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Concepts
        </Link>
        
        <div className="mb-16">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-foreground mb-6 tracking-tight">{concept.title}</h1>
          <div className="h-px w-24 bg-primary/30 mb-8"></div>
          <p className="text-2xl text-primary font-heading leading-relaxed mb-12">
            {concept.description}
          </p>
          
          <div className="text-lg md:text-xl text-muted-foreground leading-loose space-y-6">
            {concept.content.split('\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
