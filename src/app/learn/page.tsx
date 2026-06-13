import Link from "next/link";
import { ArrowLeft, BookOpen, Compass, Heart, Sunrise } from "lucide-react";

export const metadata = {
  title: "Learning Path - Pushtimarg",
  description: "A structured, beginner-friendly journey into the path of grace.",
};

export default function LearnPage() {
  const paths = [
    {
      title: "1. The Foundation",
      description: "Understand the core philosophy of grace (Pushti) and how it differs from other spiritual paths.",
      icon: <Sunrise className="w-6 h-6" />,
      links: [
        { label: "What is Pushtimarg?", href: "/concepts/pushti" },
        { label: "The Role of Krupa (Grace)", href: "/concepts/krupa" }
      ]
    },
    {
      title: "2. The Divine Connection",
      description: "Learn about the sacred initiation that reconnects the soul to the Supreme Reality.",
      icon: <Compass className="w-6 h-6" />,
      links: [
        { label: "Understanding Brahmasambandh", href: "/concepts/brahmasambandh" },
        { label: "Siddhant Rahasya (The Secret Doctrine)", href: "/granths/siddhant-rahasya" }
      ]
    },
    {
      title: "3. The Practice of Love",
      description: "Discover how devotion translates into daily life through selfless service and deep affection.",
      icon: <Heart className="w-6 h-6" />,
      links: [
        { label: "The Meaning of Seva", href: "/concepts/seva" },
        { label: "Ashtayama Seva (Daily Routine)", href: "/seva" },
        { label: "Bhakti (Stages of Devotion)", href: "/concepts/bhakti" }
      ]
    },
    {
      title: "4. Sacred Manuscripts",
      description: "Dive into the foundational texts composed by Shri Mahaprabhuji to guide devotees.",
      icon: <BookOpen className="w-6 h-6" />,
      links: [
        { label: "Yamunashtakam (Hymn of Grace)", href: "/granths/yamunashtakam" },
        { label: "Navratna (Nine Jewels of Peace)", href: "/granths/navratna" },
        { label: "Explore the Full Library", href: "/granths" }
      ]
    }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-background pt-16 md:pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-4xl">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="mb-20 max-w-3xl">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-foreground mb-6 tracking-tight">Your Learning Journey</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Welcome to the path of grace. Whether you are a beginner or looking to deepen your understanding, follow this structured path to explore the philosophy, practices, and literature of Pushtimarg.
          </p>
        </div>
        
        <div className="relative border-l border-border/40 ml-6 md:ml-8 space-y-16 py-4">
          {paths.map((path, idx) => (
            <div key={idx} className="relative pl-10 md:pl-16">
              <div className="absolute -left-6 top-0 w-12 h-12 rounded-full bg-card border border-border shadow-sm flex items-center justify-center text-primary">
                {path.icon}
              </div>
              
              <h2 className="font-heading text-3xl font-medium text-foreground mb-4">{path.title}</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-2xl">{path.description}</p>
              
              <div className="flex flex-col gap-3">
                {path.links.map((link, lIdx) => (
                  <Link 
                    key={lIdx} 
                    href={link.href}
                    className="inline-flex items-center text-foreground hover:text-primary transition-colors py-2 px-4 rounded-lg bg-primary/5 hover:bg-primary/10 border border-primary/10 w-fit"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mr-3"></span>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
