import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Festivals - Pushtimarg",
  description: "Explore the vibrant festivals and Utsavs of Pushtimarg.",
};

export default function FestivalsPage() {
  const festivals = [
    {
      title: "Nand Mahotsav",
      description: "Celebrating the birth of Lord Krishna in Nanda Bhavan. A joyous occasion of distributing sweets and celebrating the arrival of the divine child.",
      season: "Shravan/Bhadrapad",
    },
    {
      title: "Annakut & Govardhan Puja",
      description: "The grand offering of food to Shrinathji, commemorating the lifting of Mount Govardhan. The largest variety of culinary offerings is presented.",
      season: "Kartik",
    },
    {
      title: "Hindola",
      description: "The monsoon festival of swings. For a month, the Lord is gently rocked in beautifully decorated swings made of flowers, silver, gold, and mirrors.",
      season: "Ashadh/Shravan",
    },
    {
      title: "Sharad Purnima",
      description: "The celebration of the divine Raas Leela under the full autumn moon. The Lord wears silver brocade and white garments to reflect the moonlight.",
      season: "Ashwin",
    },
    {
      title: "Holi & Rasiya",
      description: "The spring festival of colors. Starting from Vasant Panchami for 40 days, the Lord plays with colored powder (Gulal) and songs (Rasiya) are sung.",
      season: "Phalgun",
    },
    {
      title: "Rath Yatra",
      description: "The chariot festival during the summer. The Lord is placed in a beautiful chariot to give Him relief from the heat.",
      season: "Ashadh",
    }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-background pt-16 md:pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="mb-16 max-w-3xl">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-foreground mb-6 tracking-tight">Festivals & Utsavs</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            In Pushtimarg, every day is a festival. The Lord is treated not as an idol, but as a living child, and the changing seasons are celebrated with immense love, distinct ragas (music), shringaar (adornment), and bhog (offerings).
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {festivals.map((festival, idx) => (
            <div key={idx} className="group flex flex-col p-8 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <span className="font-heading text-8xl">{idx + 1}</span>
               </div>
               <span className="text-primary text-sm font-medium tracking-widest uppercase mb-4">{festival.season}</span>
               <h3 className="font-heading text-3xl font-medium text-foreground mb-4">{festival.title}</h3>
               <p className="text-muted-foreground leading-relaxed text-lg z-10">{festival.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
