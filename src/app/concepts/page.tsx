import { ConceptCard } from "@/components/concept-card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Core Concepts - Pushtimarg",
  description: "Explore the foundational principles of Pushtimarg.",
};

export default function ConceptsPage() {
  const concepts = [
    {
      title: "Pushti",
      description: "The unalloyed, unconditional grace of the Divine. It is the core philosophy that true spiritual union is achieved only through divine grace, not individual effort alone.",
      href: "/concepts/pushti"
    },
    {
      title: "Seva",
      description: "Loving, selfless service offered to Shrinathji. It is not ritualistic worship, but a spontaneous overflow of devotion and love.",
      href: "/concepts/seva"
    },
    {
      title: "Brahmasambandh",
      description: "The sacred initiation that establishes a direct, eternal relationship between the soul and the Supreme Reality.",
      href: "/concepts/brahmasambandh"
    },
    {
      title: "Krupa",
      description: "The divine compassion that descends upon the devotee, awakening the dormant seed of devotion and love.",
      href: "/concepts/krupa"
    },
    {
      title: "Bhakti",
      description: "Unconditional, pure devotion and love towards the Divine. In Pushtimarg, Bhakti is both the means and the end.",
      href: "/concepts/bhakti"
    },
    {
      title: "Swaroop",
      description: "The true, eternal, and blissful form of the Divine. Shrinathji is the ultimate Swaroop worshipped in Pushtimarg.",
      href: "/concepts/swaroop"
    }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-background pt-16 md:pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="mb-16 max-w-3xl">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-foreground mb-6 tracking-tight">Core Concepts</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Explore the foundational principles of Pushtimarg. These core concepts form the bedrock of the path of grace, devotion, and selfless service.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {concepts.map((concept, idx) => (
            <ConceptCard 
              key={idx}
              title={concept.title}
              description={concept.description}
              href={concept.href}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
