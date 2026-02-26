import { motion } from "motion/react";
import { Clock, Users, Star, CheckCircle } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: <Clock className="w-7 h-7" />,
      title: "Zero Stress Booking",
      desc: "Forget the rush for station autos. Secure your group seat days in advance.",
      color: "bg-blue-50 text-blue-600",
      accent: "border-blue-100",
    },
    {
      icon: <Users className="w-7 h-7" />,
      title: "Travel with Peers",
      desc: "Exclusive network for students. Safety and comfort of traveling with fellow hostelites.",
      color: "bg-brand-pink/10 text-brand-pink",
      accent: "border-brand-pink/20",
    },
    {
      icon: <Star className="w-7 h-7" />,
      title: "Student Pricing",
      desc: "Optimized for minimal student budgets with special discounts for verified IDs.",
      color: "bg-brand-yellow/10 text-brand-yellow-600",
      accent: "border-brand-yellow/30",
    },
    {
      icon: <CheckCircle className="w-7 h-7" />,
      title: "Direct Confirm",
      desc: "Instant confirmation on WhatsApp with vehicle and group coordinator details.",
      color: "bg-green-50 text-green-600",
      accent: "border-green-100",
    },
  ];

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <span className="text-xs font-black text-brand-pink uppercase tracking-[0.3em] mb-4 block">
            Engineered for Students
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">
            Why Hundreds of Students <br />
            Trust <span className="text-gradient">SafatYatra</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -8 }}
              className={`p-10 rounded-[2.5rem] border-2 ${feature.accent} bg-white transition-transform, background-color, box-shadow hover:shadow-2xl hover:shadow-slate-100 group`}
            >
              <div
                className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-10 shadow-sm group-hover:scale-110 transition-transform`}
              >
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
