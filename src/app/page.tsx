import { HomeHero } from "@/components/home-hero";
import { LearningPath } from "@/components/learning-path";
import { ConceptCard } from "@/components/concept-card";
import { GranthCard } from "@/components/granth-card";
import { Logo } from "@/components/logo";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HomeHero />
      <LearningPath />
      
      {/* Featured Concepts Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-12 flex items-end justify-between">
            <div className="max-w-2xl">
              <h2 className="font-heading text-4xl md:text-5xl font-medium text-foreground mb-4">Core Concepts</h2>
              <p className="text-muted-foreground text-lg">Essential principles to understand the tradition. Each concept is presented with clarity and depth.</p>
            </div>
            <a href="/concepts" className="hidden sm:inline-flex text-primary font-medium hover:text-primary/80 transition-colors pb-2">
              View all concepts &rarr;
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ConceptCard 
              title="Pushti" 
              description="The unalloyed, unconditional grace of the Divine. It is the core philosophy that true spiritual union is achieved only through divine grace, not individual effort alone."
              href="/concepts/pushti"
            />
            <ConceptCard 
              title="Seva" 
              description="Loving, selfless service offered to Shrinathji. It is not ritualistic worship, but a spontaneous overflow of devotion and love."
              href="/concepts/seva"
            />
            <ConceptCard 
              title="Brahmasambandh" 
              description="The sacred initiation that establishes a direct, eternal relationship between the soul and the Supreme Reality."
              href="/concepts/brahmasambandh"
            />
            <ConceptCard 
              title="Krupa" 
              description="The divine compassion that descends upon the devotee, awakening the dormant seed of devotion and love."
              href="/concepts/krupa"
            />
          </div>
          <div className="mt-8 sm:hidden text-center">
            <a href="/concepts" className="inline-flex text-primary font-medium hover:text-primary/80 transition-colors">
              View all concepts &rarr;
            </a>
          </div>
        </div>
      </section>
      
      {/* Featured Granths Section */}
      <section className="py-24 bg-muted/20 border-t border-border/40">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-12 flex items-end justify-between">
            <div className="max-w-2xl">
              <h2 className="font-heading text-4xl md:text-5xl font-medium text-foreground mb-4">Manuscript Library</h2>
              <p className="text-muted-foreground text-lg">Explore the foundational texts with authentic translations, meaning, and profound commentary.</p>
            </div>
            <a href="/granths" className="hidden sm:inline-flex text-primary font-medium hover:text-primary/80 transition-colors pb-2">
              Enter the library &rarr;
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GranthCard 
              title="Yamunashtakam" 
              author="Shri Mahaprabhuji"
              verses={9}
              href="/granths/yamunashtakam"
            />
            <GranthCard 
              title="Siddhant Rahasya" 
              author="Shri Mahaprabhuji"
              verses={8}
              href="/granths/siddhant-rahasya"
            />
            <GranthCard 
              title="Navratna" 
              author="Shri Mahaprabhuji"
              verses={9}
              href="/granths/navratna"
            />
            <GranthCard 
              title="Bhakti Vardhini" 
              author="Shri Mahaprabhuji"
              verses={11}
              href="/granths/bhakti-vardhini"
            />
            <GranthCard 
              title="Vivek Dhairya Ashraya" 
              author="Shri Mahaprabhuji"
              verses={17}
              href="/granths/vivek-dhairya-ashraya"
            />
            <GranthCard 
              title="Chatusshloki" 
              author="Shri Mahaprabhuji"
              verses={4}
              href="/granths/chatusshloki"
            />
          </div>
        </div>
      </section>
      
      {/* Footer minimal */}
      <footer className="py-16 border-t border-border bg-background">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Logo />
            <p className="text-muted-foreground text-sm max-w-xs">
              A digital manuscript library preserving timeless wisdom for the modern seeker.
            </p>
          </div>
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Pushtimarg Library. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
