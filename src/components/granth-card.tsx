import Link from "next/link";
import { BookText } from "lucide-react";

interface GranthCardProps {
  title: string;
  author: string;
  verses: number;
  href: string;
}

export function GranthCard({ title, author, verses, href }: GranthCardProps) {
  return (
    <Link 
      href={href}
      className="group flex flex-col p-8 bg-card border border-border hover:border-primary/40 rounded-xl transition-all hover:shadow-lg relative overflow-hidden"
    >
      {/* Decorative manuscript binding line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/40 via-primary to-primary/40" />
      
      <div className="flex items-center gap-3 text-muted-foreground mb-4">
        <BookText className="w-5 h-5 text-primary/70" />
        <span className="text-xs font-medium uppercase tracking-widest">{verses} Verses</span>
      </div>
      
      <h3 className="font-heading text-2xl md:text-3xl font-medium text-foreground mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm">
        By {author}
      </p>
      
      <div className="mt-8 flex justify-end">
        <span className="text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
          Open Manuscript <span className="ml-1">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
