import { motion } from "motion/react";
import { Zap, Calendar, MapPin, Clock, ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-44 pb-32 overflow-hidden noise-overlay">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-brand-indigo/10 rounded-full blur-[120px] pointer-events-none will-change-transform transform-gpu"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-pink/10 rounded-full blur-[100px] pointer-events-none will-change-transform transform-gpu"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-sm font-bold mb-8">
              <span className="flex h-2 w-2 rounded-full bg-brand-pink animate-pulse mr-3"></span>
              <span className="text-slate-600">Holi Special</span>
              <span className="mx-2 text-slate-300">|</span>
              <span className="text-brand-indigo">Limited Shared Slots</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-8">
              Holi <span className="text-gradient">Carpool</span> <br />
              Made Simple.
            </h1>

            <p className="text-xl text-slate-500 mb-12 max-w-lg leading-relaxed font-medium">
              Join fellow students for safe, affordable shared rides from Campus
              to Vadodara Railway Station.
            </p>

            <div className="flex flex-col sm:flex-row gap-5">
              <button className="flex items-center justify-center bg-brand-indigo text-white px-10 py-5 rounded-4xl font-black text-lg hover:bg-brand-indigo/90 transition-transform shadow-2xl shadow-brand-indigo/30 hover:scale-105 active:scale-95 group">
                <Zap className="w-5 h-5 mr-3 fill-white" />
                Reserve My Seat
              </button>
              <button className="flex items-center justify-center bg-white text-slate-900 border-2 border-slate-100 px-10 py-5 rounded-4xl font-black text-lg hover:border-brand-indigo/20 transition-transform hover:scale-105 active:scale-95">
                <Calendar className="w-5 h-5 mr-3 text-brand-indigo" />
                Available Slots
              </button>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-12 h-12 rounded-full border-4 border-[#FAFAFF] bg-slate-200 overflow-hidden ring-1 ring-slate-100"
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${i + 20}`}
                      alt="User"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-black text-slate-900">
                  120+ students joined
                </p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Confirmed for Holi 2025
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "circOut" }}
            className="relative"
          >
            {/* Main Floating Card */}
            <div className="relative glass p-10 rounded-[3rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.12)] overscroll-behavior-contain">
              <div className="flex items-center justify-between mb-10">
                <div>
                  <p className="text-xs font-black text-brand-pink uppercase tracking-[0.2em] mb-2">
                    Primary Route
                  </p>
                  <h3 className="text-3xl font-black text-slate-900">
                    Campus <span className="text-brand-indigo mx-2">→</span>{" "}
                    Station
                  </h3>
                </div>
                <div className="h-16 w-16 bg-brand-indigo/10 rounded-3xl flex items-center justify-center text-brand-indigo ring-1 ring-brand-indigo/20">
                  <MapPin className="w-8 h-8" />
                </div>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: <Calendar className="w-6 h-6" />,
                    label: "Next Date",
                    value: "March 24, 2025",
                  },
                  {
                    icon: <Clock className="w-6 h-6" />,
                    label: "Peak Slot",
                    value: "10:00 AM - 02:00 PM",
                  },
                  {
                    icon: <Zap className="w-6 h-6" />,
                    label: "Contribution",
                    value: "₹650-750",
                    highlight: true,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center p-5 rounded-3xl border ${item.highlight ? "bg-brand-indigo/5 border-brand-indigo/10" : "bg-white border-slate-100 shadow-sm"}`}
                  >
                    <div
                      className={`${item.highlight ? "text-brand-indigo" : "text-slate-400"} mr-4`}
                    >
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] uppercase tracking-widest font-black text-slate-400 mb-0.5">
                        {item.label}
                      </p>
                      <p
                        className={`font-black text-lg ${item.highlight ? "text-brand-indigo" : "text-slate-900"}`}
                      >
                        {item.value}
                      </p>
                    </div>
                    {item.highlight && (
                      <span className="text-[10px] font-black uppercase text-brand-pink animate-pulse">
                        Low Space
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-center gap-2 text-sm font-bold text-slate-400">
                <ShieldCheck className="w-5 h-5 text-green-500" />
                Verified Student Travel Network
              </div>
            </div>

            {/* Decorative Mini-Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-12 -left-12 glass p-6 rounded-3xl shadow-2xl hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/30">
                  <Zap className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase">
                    Available
                  </p>
                  <p className="text-sm font-black text-slate-900">
                    4 New Slots Today
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
