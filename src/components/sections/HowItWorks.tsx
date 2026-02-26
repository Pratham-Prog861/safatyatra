import { motion } from "motion/react";
import { Calendar, Zap, CheckCircle } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Select Dates",
      desc: "Choose your travel time slot.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Reserve Spot",
      desc: "Pay ₹49 to join the shared pool.",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Travel Safe",
      desc: "Get WhatsApp details and go!",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-32 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            Simple As <span className="text-brand-pink">One, Two...</span>
          </h2>
          <p className="text-xl text-slate-500 font-medium">
            Three steps to your comfortable ride home.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line Decoration */}
          <div className="absolute top-1/2 left-0 w-full h-px border-t-2 border-dashed border-slate-100 hidden md:block -translate-y-12"></div>

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="relative group text-center"
            >
              <div className="w-24 h-24 bg-[#FAFAFF] rounded-4xl flex items-center justify-center mx-auto mb-8 border-2 border-slate-50 shadow-sm relative z-10 group-hover:bg-brand-indigo group-hover:text-white transition-transform, background-color, box-shadow, rotate duration-500 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-2xl group-hover:shadow-brand-indigo/30">
                <div className="absolute -top-4 -right-4 w-10 h-10 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center text-brand-indigo font-black text-lg group-hover:text-brand-indigo group-hover:rotate-12 transition-transform, background-color, box-shadow, rotate">
                  0{idx + 1}
                </div>
                {step.icon}
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4">
                {step.title}
              </h3>
              <p className="text-slate-500 font-medium leading-relaxed max-w-[240px] mx-auto">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
