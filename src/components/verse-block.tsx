interface VerseBlockProps {
  verseNumber: number;
  original: string;
  translation: string;
  meaning: string;
  commentary?: string;
}

export function VerseBlock({ verseNumber, original, translation, meaning, commentary }: VerseBlockProps) {
  return (
    <article id={`verse-${verseNumber}`} className="scroll-mt-32">
      <div className="mb-6">
        <span className="inline-block text-xs font-medium uppercase tracking-wider text-primary border border-primary/20 bg-primary/5 px-3 py-1 rounded-full">
          Verse {verseNumber}
        </span>
      </div>
      
      {/* Original Sanskrit */}
      <div className="mb-10 p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-sm overflow-hidden">
        <p className="font-heading text-3xl md:text-4xl text-foreground leading-relaxed break-words whitespace-pre-wrap text-center md:text-left">
          {original.split(/\\n|\n/).map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </p>
      </div>
      
      {/* Translation & Meaning */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 border-l-2 border-primary/30 pl-6 ml-2">
        <div>
          <h4 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-3">Translation</h4>
          <p className="text-xl font-heading text-foreground leading-relaxed italic">
            "{translation}"
          </p>
        </div>
        <div>
          <h4 className="text-xs font-medium tracking-widest uppercase text-muted-foreground mb-3">Meaning</h4>
          <p className="text-foreground leading-relaxed">
            {meaning}
          </p>
        </div>
      </div>
      
      {/* Commentary */}
      {commentary && (
        <div className="bg-muted/30 border border-border/50 rounded-2xl p-8 ml-2">
          <h4 className="text-xs font-medium tracking-widest uppercase text-primary mb-4 flex items-center">
            <span className="w-6 h-px bg-primary mr-3"></span>
            Commentary
          </h4>
          <p className="text-foreground leading-relaxed text-[1.05rem]">
            {commentary}
          </p>
        </div>
      )}
    </article>
  );
}
