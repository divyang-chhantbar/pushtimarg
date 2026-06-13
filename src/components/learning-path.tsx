export function LearningPath() {
  const steps = [
    { title: "What is Pushtimarg?", description: "The path of divine grace and unalloyed devotion." },
    { title: "Mahaprabhuji", description: "The life and teachings of the founding Acharya." },
    { title: "Pushti", description: "Understanding the philosophy of absolute grace." },
    { title: "Brahmasambandh", description: "The sacred initiation and spiritual relationship." },
    { title: "Seva", description: "The practice of loving, selfless service to the Divine." },
    { title: "Daily Practice", description: "Living the tradition in the modern world." },
  ];

  return (
    <section className="py-24 bg-muted/40 border-y border-border/40">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="text-primary font-medium tracking-widest uppercase text-xs mb-3 block">For Beginners</span>
          <h2 className="font-heading text-4xl md:text-5xl font-medium text-foreground mb-4">Guided Learning Path</h2>
          <p className="text-muted-foreground text-lg">A structured journey to understand the core principles, philosophy, and practices of the tradition.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative p-8 bg-background border border-border/60 rounded-2xl hover:border-primary/30 hover:shadow-sm transition-all group cursor-pointer">
              <div className="text-6xl font-heading font-light text-primary/10 mb-4 group-hover:text-primary/20 transition-colors">
                0{index + 1}
              </div>
              <h3 className="text-xl font-medium mb-3 text-foreground group-hover:text-primary transition-colors">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
