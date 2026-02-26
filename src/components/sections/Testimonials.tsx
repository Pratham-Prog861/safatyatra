import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Aarav Patel",
      role: "Engineering Student",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop",
      quote:
        "SafatYatra made my Holi trip so easy! No more fighting for train tickets. The ride was comfortable and I made new friends.",
    },
    {
      name: "Priya Sharma",
      role: "Medical Student",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
      quote:
        "Safe, reliable, and affordable. As a female traveler, safety was my priority and SafatYatra delivered perfectly.",
    },
    {
      name: "Rohan Gupta",
      role: "MBA Student",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
      quote:
        "The group booking feature is a game changer. We booked a whole car for our group and had a blast on the way home.",
    },
  ];

  return (
    <section className="py-32 bg-[#FAFAFF] noise-overlay overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">
            Student <span className="text-brand-indigo">Voices</span>
          </h2>
          <p className="text-xl text-slate-500 font-medium">
            Hear from the community travelling with SafatYatra.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 rounded-[3.5rem] border border-slate-100 relative shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-transform, box-shadow group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-brand-indigo/5 group-hover:text-brand-indigo/10 transition-colors" />

              <div className="flex items-center mb-10">
                <div className="relative">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-16 h-16 rounded-2xl object-cover mr-5 shadow-lg border-2 border-white ring-1 ring-slate-100"
                  />
                  <div className="absolute -bottom-2 right-0 w-6 h-6 bg-brand-pink rounded-lg flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform">
                    <Star className="w-3 h-3 fill-current" />
                  </div>
                </div>
                <div>
                  <h4 className="font-black text-slate-900 text-lg uppercase tracking-tight">
                    {t.name}
                  </h4>
                  <p className="text-[10px] font-black text-brand-indigo uppercase tracking-widest">
                    {t.role}
                  </p>
                </div>
              </div>

              <p className="text-slate-600 font-medium italic text-lg leading-relaxed">
                "{t.quote}"
              </p>

              <div className="mt-8 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-3 h-3 text-brand-yellow fill-current"
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
