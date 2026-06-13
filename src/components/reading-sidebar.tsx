import { List } from "lucide-react";

export function ReadingSidebar({ title, totalVerses = 9 }: { title: string, totalVerses?: number }) {
  const verses = Array.from({ length: totalVerses }, (_, i) => i + 1);
  
  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-border/40 bg-background overflow-y-auto sticky top-16 h-[calc(100vh-4rem)]">
      <div className="p-6 border-b border-border/40">
        <div className="flex items-center gap-2 font-medium text-sm uppercase tracking-wider text-muted-foreground mb-2">
          <List className="w-4 h-4" /> Contents
        </div>
        <h3 className="font-heading text-xl font-medium text-foreground truncate">{title}</h3>
      </div>
      
      <nav className="p-4 space-y-1">
        <a href="#introduction" className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
          Introduction
        </a>
        {verses.map((v) => (
          <a key={v} href={`#verse-${v}`} className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
            Verse {v}
          </a>
        ))}
        <a href="#conclusion" className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors">
          Conclusion
        </a>
      </nav>
    </aside>
  );
}
