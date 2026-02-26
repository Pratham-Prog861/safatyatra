import { Instagram, Twitter, Facebook, Zap } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-brand-indigo via-brand-pink to-brand-yellow"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 bg-brand-indigo rounded-xl flex items-center justify-center text-white">
                <Zap className="w-6 h-6 fill-current" />
              </div>
              <span className="text-3xl font-black font-heading tracking-tighter">
                SafatYatra
              </span>
            </div>
            <p className="text-slate-400 max-w-sm text-lg font-medium leading-relaxed">
              Making student travel safe, affordable, and festive. From campus
              to station, we've got you covered.
            </p>
            <div className="flex space-x-6">
              <Instagram className="w-6 h-6 text-slate-400 hover:text-brand-pink cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-slate-400 hover:text-brand-indigo cursor-pointer transition-colors" />
              <Facebook className="w-6 h-6 text-slate-400 hover:text-brand-indigo cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-black text-xs uppercase tracking-[0.3em] text-slate-500">
              Resource
            </h4>
            <ul className="space-y-4 text-lg font-bold">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  How it Works
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Verified Rides
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-black text-xs uppercase tracking-[0.3em] text-slate-500">
              Legal
            </h4>
            <ul className="space-y-4 text-lg font-bold">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/50 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm font-bold">
            © 2025 SafatYatra. Built for the student community.
          </p>
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">
              Operational In Vadodara
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
