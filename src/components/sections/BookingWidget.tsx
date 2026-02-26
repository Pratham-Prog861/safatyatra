import { motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Clock,
  CheckCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState, ChangeEvent } from "react";
import { cn } from "../../lib/utils";

export function BookingWidget() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const dates = ["Mar 22", "Mar 23", "Mar 24", "Mar 25"];
  const RIDE_COST = 189;
  const RESERVATION_FEE = 49;
  const DISCOUNT = 20;

  const slots = [
    { time: "08:00 AM", filled: 2, total: 5 },
    { time: "01:00 PM", filled: 1, total: 5 },
    { time: "03:00 PM", filled: 3, total: 5 },
    { time: "05:00 PM", filled: 4, total: 5 },
    { time: "08:00 PM", filled: 5, total: 5 },
  ];

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
      setTimeout(() => setIsVerified(true), 1500);
    }
  };

  const finalPayable = isVerified
    ? RIDE_COST - RESERVATION_FEE - DISCOUNT
    : RIDE_COST - RESERVATION_FEE;

  return (
    <section id="booking" className="py-32 bg-[#FAFAFF] relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_400px] gap-12 items-start">
          {/* Main Selection Area */}
          <div className="space-y-12">
            <div>
              <span className="text-xs font-black text-brand-indigo uppercase tracking-[0.3em] mb-4 block">
                Reservation Desk
              </span>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                Secure Your <span className="text-brand-indigo">Holi Seat</span>
              </h2>
              <p className="text-lg text-slate-500 font-medium max-w-xl">
                We sync your departure with other students from your hostel for
                a seamless group ride.
              </p>
            </div>

            {/* Date Picker */}
            <div className="space-y-6">
              <label className="flex items-center gap-2 text-sm font-black text-slate-900 uppercase tracking-widest">
                <Calendar className="w-4 h-4 text-brand-pink" />
                Step 1: Choose Travel Date
              </label>
              <div className="flex flex-wrap gap-4">
                {dates.map((date) => (
                  <button
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={cn(
                      "px-8 py-5 rounded-4xl text-lg font-black transition-transform, background-color, border-color border-2",
                      selectedDate === date
                        ? "bg-brand-indigo text-white border-brand-indigo shadow-2xl shadow-brand-indigo/30 scale-105"
                        : "bg-white text-slate-400 border-slate-100 hover:border-brand-indigo/20 hover:text-slate-900",
                    )}
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Grid */}
            <div className="space-y-6">
              <label className="flex items-center gap-2 text-sm font-black text-slate-900 uppercase tracking-widest">
                <Clock className="w-4 h-4 text-brand-pink" />
                Step 2: Pick Available Slot
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {slots.map((slot) => {
                  const isFull = slot.filled >= slot.total;
                  const isSelected = selectedTime === slot.time;
                  const fillPercentage = (slot.filled / slot.total) * 100;

                  return (
                    <button
                      key={slot.time}
                      disabled={isFull}
                      onClick={() => setSelectedTime(slot.time)}
                      className={cn(
                        "relative p-6 rounded-[2.5rem] border-2 text-left transition-transform, background-color, border-color, box-shadow group overflow-hidden",
                        isSelected
                          ? "bg-white border-brand-indigo shadow-2xl shadow-brand-indigo/10 scale-[1.02]"
                          : "bg-white border-slate-100 opacity-90 hover:opacity-100 hover:border-brand-indigo/20",
                        isFull && "opacity-40 cursor-not-allowed grayscale",
                      )}
                    >
                      {/* Progress background indicator */}
                      <div
                        className={cn(
                          "absolute bottom-0 left-0 h-1 transition-all duration-700",
                          isFull ? "bg-red-500" : "bg-brand-indigo",
                        )}
                        style={{ width: `${fillPercentage}%` }}
                      />

                      <div className="flex justify-between items-center mb-6">
                        <span
                          className={cn(
                            "text-2xl font-black",
                            isSelected ? "text-brand-indigo" : "text-slate-900",
                          )}
                        >
                          {slot.time}
                        </span>
                        {isSelected && (
                          <CheckCircle className="w-6 h-6 text-brand-indigo fill-brand-indigo/10" />
                        )}
                      </div>

                      <div className="flex justify-between items-end">
                        <div className="space-y-1">
                          <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                            Availability
                          </p>
                          <p
                            className={cn(
                              "text-xs font-black uppercase tracking-widest",
                              isFull
                                ? "text-red-500"
                                : slot.filled >= slot.total - 1
                                  ? "text-orange-500 animate-pulse"
                                  : "text-slate-900",
                            )}
                          >
                            {isFull
                              ? "Sold Out"
                              : `${slot.total - slot.filled} Seats Left`}
                          </p>
                        </div>
                        <div className="flex -space-x-2">
                          {Array.from({ length: 3 }).map((_, i) => (
                            <div
                              key={i}
                              className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 overflow-hidden ring-1 ring-slate-100"
                            >
                              <img
                                src={`https://i.pravatar.cc/100?img=${i + 40 + slot.filled * 2}`}
                                alt="User"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Checkout Card */}
          <div className="sticky top-32 space-y-6">
            <div className="glass p-8 rounded-[3rem] shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)]">
              <h3 className="text-2xl font-black text-slate-900 mb-8">
                Trip Summary
              </h3>

              <div className="space-y-6 mb-8 text-sm font-bold">
                <div className="flex justify-between text-slate-400">
                  <span>Selected Slot</span>
                  <span className="text-slate-900">
                    {selectedDate || "—"} / {selectedTime || "—"}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Base Contribution</span>
                  <span className="text-slate-900">₹{RIDE_COST}</span>
                </div>
                {isVerified && (
                  <div className="flex justify-between text-green-600">
                    <span>Student Discount</span>
                    <span>- ₹{DISCOUNT}</span>
                  </div>
                )}
                <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-slate-900">Advance Balance</span>
                  <span className="text-3xl font-black text-brand-indigo">
                    ₹{RESERVATION_FEE}
                  </span>
                </div>
              </div>

              {/* ID Verification Portal */}
              <div className="bg-slate-50 rounded-3xl p-6 mb-8 border border-slate-100">
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-brand-indigo shadow-sm shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase tracking-widest text-slate-900 mb-1">
                      Student ID Reward
                    </p>
                    <p className="text-[11px] font-bold text-slate-400 leading-tight">
                      Unlock ₹{DISCOUNT} off by showing your hostel/college ID.
                    </p>
                  </div>
                </div>

                <label className="block">
                  <button className="w-full bg-white text-brand-indigo border-2 border-brand-indigo/10 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-brand-indigo hover:text-white hover:border-brand-indigo transition-colors, border-color group overflow-hidden relative">
                    <span className="relative z-10">
                      {uploadedFile ? uploadedFile : "Upload Student ID"}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileUpload}
                      accept="image/*"
                    />
                  </button>
                </label>
                {isVerified && (
                  <p className="text-center text-[10px] font-black text-green-600 uppercase tracking-widest mt-3 animate-bounce">
                    Verification Applied!
                  </p>
                )}
              </div>

              <button
                disabled={!selectedDate || !selectedTime}
                onClick={() => setShowConfirmation(true)}
                className="w-full bg-slate-900 text-white py-5 rounded-4xl font-black text-lg shadow-2xl shadow-slate-200 hover:bg-slate-800 transition-transform, background-color, box-shadow hover:scale-105 active:scale-95 disabled:opacity-30 disabled:grayscale disabled:hover:scale-100 flex items-center justify-center group"
              >
                Proceed to Pay
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="flex justify-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-green-500" /> SSL SECURE
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-3 h-3 text-brand-pink" /> 100% STUDENT ONLY
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md overscroll-behavior-contain">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white rounded-[3.5rem] shadow-2xl max-w-lg w-full p-12 text-center noise-overlay"
          >
            <div className="w-24 h-24 bg-green-100 rounded-4xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-green-100/50">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-4">
              You're All Set!
            </h3>
            <p className="text-lg text-slate-500 font-medium mb-10 leading-relaxed">
              We've received your ₹{RESERVATION_FEE} advance. Check your
              WhatsApp for the confirmation ticket.
            </p>

            <div className="bg-[#FAFAFF] rounded-3xl p-6 border border-slate-100 mb-10 space-y-4">
              <div className="flex justify-between border-b border-slate-200/50 pb-4">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  Time Slot
                </span>
                <span className="text-sm font-black text-slate-900">
                  {selectedDate} @ {selectedTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  Balance at Ride
                </span>
                <span className="text-lg font-black text-brand-indigo">
                  ₹{finalPayable}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowConfirmation(false)}
              className="w-full bg-brand-indigo text-white py-5 rounded-4xl font-black text-xl hover:bg-brand-indigo/90 transition-transform, background-color, box-shadow hover:scale-105 active:scale-95 shadow-xl shadow-brand-indigo/30"
            >
              Great, See You!
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}
