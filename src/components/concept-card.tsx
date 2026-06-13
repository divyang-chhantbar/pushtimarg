import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ConceptCardProps {
  title: string;
  description: string;
  href: string;
}

export function ConceptCard({ title, description, href }: ConceptCardProps) {
  return (
    <Link 
      href={href}
      className="group relative flex flex-col p-8 bg-background border border-border/50 hover:border-primary/30 rounded-2xl transition-all duration-300 hover:shadow-md overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-16 -mt-16 transition-transform duration-500 group-hover:scale-110" />
      
      <h3 className="font-heading text-3xl font-medium text-foreground mb-4 relative z-10">
        {title}
      </h3>
      <p className="text-muted-foreground leading-relaxed mb-8 relative z-10 flex-1">
        {description}
      </p>
      
      <div className="flex items-center text-primary font-medium text-sm transition-transform duration-300 group-hover:translate-x-1 relative z-10">
        Read Concept <ArrowRight className="w-4 h-4 ml-1" />
      </div>
    </Link>
  );
}
