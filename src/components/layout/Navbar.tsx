import { motion } from "motion/react";
import { Zap } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl glass rounded-3xl px-6 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 bg-brand-indigo rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-indigo/20">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <span className="text-2xl font-bold font-heading tracking-tighter text-slate-900">
            Safat<span className="text-brand-pink">Yatra</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#how-it-works"
            className="text-sm font-semibold text-slate-600 hover:text-brand-indigo transition-colors relative group"
          >
            How it Works
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-indigo transition-all group-hover:w-full"></span>
          </a>
          <a
            href="#booking"
            className="text-sm font-semibold text-slate-600 hover:text-brand-indigo transition-colors relative group"
          >
            Find a Ride
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-indigo transition-all group-hover:w-full"></span>
          </a>
          <a
            href="#features"
            className="text-sm font-semibold text-slate-600 hover:text-brand-indigo transition-colors relative group"
          >
            Why Carpool
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-indigo transition-all group-hover:w-full"></span>
          </a>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-2xl font-bold hover:bg-slate-800 transition-transform hover:scale-105 active:scale-95 shadow-xl shadow-slate-200">
            Reserve Seat
          </button>
        </div>

        <button
          className="md:hidden h-10 w-10 flex flex-col items-center justify-center gap-1.5 bg-slate-100 rounded-xl"
          aria-label="Toggle Menu"
        >
          <span className="w-5 h-0.5 bg-slate-900 rounded-full"></span>
          <span className="w-5 h-0.5 bg-slate-900 rounded-full"></span>
        </button>
      </div>
    </nav>
  );
}
