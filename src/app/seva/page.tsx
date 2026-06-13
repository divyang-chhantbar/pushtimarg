import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Ashtayama Seva - Pushtimarg",
  description: "Understanding the eightfold daily service of Shrinathji.",
};

export default function SevaPage() {
  const darshans = [
    {
      title: "Mangala",
      time: "Early Morning",
      description: "The first darshan of the day. The Lord is gently awakened. The mood is peaceful, and the clothes are simple as He has just woken up."
    },
    {
      title: "Shringar",
      time: "Morning",
      description: "The Lord is dressed in beautiful garments and adorned with precious jewels. A mirror is shown to Him so He can admire His attire."
    },
    {
      title: "Gwal",
      time: "Mid-Morning",
      description: "The Lord prepares to take the cows for grazing. The mood is playful, and He is offered a light snack."
    },
    {
      title: "Rajbhog",
      time: "Noon",
      description: "The most elaborate darshan. The main meal of the day is offered. After this, the Lord takes an afternoon siesta, and the temple closes."
    },
    {
      title: "Utthapan",
      time: "Late Afternoon",
      description: "The Lord awakens from His siesta. The temple opens again, and the mood shifts to the late afternoon activities."
    },
    {
      title: "Bhog",
      time: "Evening",
      description: "A light meal is offered as the Lord returns from grazing the cows. The atmosphere begins to wind down."
    },
    {
      title: "Aarti",
      time: "Dusk",
      description: "The evening lamp offering. This is to remove any evil eye (Najar) that might have been cast upon Him while He was in the forest."
    },
    {
      title: "Shayan",
      time: "Night",
      description: "The final darshan. The Lord is prepared for sleep. Ornaments are removed, lullabies are sung, and the temple closes for the night."
    }
  ];

  return (
    <div className="flex flex-col w-full min-h-screen bg-background pt-16 md:pt-24 pb-32">
      <div className="container mx-auto px-6 max-w-6xl">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
        
        <div className="mb-16 max-w-3xl">
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-foreground mb-6 tracking-tight">Ashtayama Seva</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Seva is the heart of Pushtimarg. It is the loving, selfless service rendered to the Lord. The daily routine is divided into eight periods (Ashtayama), reflecting the daily life of young Krishna in Vrindavan.
          </p>
        </div>
        
        <div className="relative border-l border-primary/20 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12 py-4">
          {darshans.map((darshan, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-6 mb-3">
                <h3 className="font-heading text-3xl font-medium text-foreground">{darshan.title}</h3>
                <span className="text-primary text-sm font-medium tracking-widest uppercase">{darshan.time}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed text-lg max-w-2xl">{darshan.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
