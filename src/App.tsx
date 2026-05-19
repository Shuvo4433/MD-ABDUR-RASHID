import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Moon, Star, Gift, Utensils, Shirt, Settings, Trophy, Home, Info, AlertCircle, CheckCircle2, ChevronRight, Sparkles, MapPin } from "lucide-react";
import { COUPON_DATA, Coupon } from "./data/coupons";
import { cn } from "./lib/utils";

const GiftBoxReveal = ({ prize, isOpen, onClose }: { prize: string; isOpen: boolean; onClose: () => void }) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setRevealed(true);
        confetti({
          particleCount: 200,
          spread: 90,
          origin: { y: 0.5 },
          colors: ['#c5a059', '#e4d0a3', '#14532d', '#ffffff']
        });
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      setRevealed(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white/40 backdrop-blur-xl">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="relative w-full max-w-lg"
      >
        {!revealed ? (
          <div className="flex flex-col items-center">
            <motion.div
              animate={{ 
                rotateY: [0, 15, -15, 15, -15, 0],
                y: [0, -20, 0]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="gift-box-animation flex items-center justify-center"
            >
              <div className="relative w-40 h-40 sm:w-56 sm:h-56 bg-gradient-to-br from-eid-gold to-eid-gold-dark rounded-3xl shadow-[0_20px_50px_rgba(197,160,89,0.4)] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-8 bg-white/20 absolute"></div>
                  <div className="h-full w-8 bg-white/20 absolute"></div>
                </div>
                <Gift className="text-white w-24 h-24 sm:w-32 sm:h-32 opacity-90" />
                <motion.div 
                  animate={{ top: ["-100%", "200%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 w-full h-20 bg-white/20 -skew-y-12"
                />
              </div>
              <div className="absolute -top-12 text-7xl sm:text-8xl animate-bounce">🎁</div>
            </motion.div>
            <h2 className="mt-12 text-3xl font-bold gold-text-gradient animate-pulse">আপনার সারপ্রাইজ গিফট তৈরি হচ্ছে...</h2>
          </div>
        ) : (
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            className="premium-card p-10 sm:p-16 text-center border-eid-gold/20 flex flex-col items-center"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="mb-8"
            >
              <div className="w-32 h-32 rounded-full bg-eid-gold/10 flex items-center justify-center border-2 border-eid-gold shadow-[0_0_30px_rgba(197,160,89,0.2)]">
                <Trophy className="w-16 h-16 text-eid-gold" />
              </div>
            </motion.div>
            
            <h3 className="text-sm font-bold text-eid-gold-dark uppercase tracking-[0.3em] mb-4">স্বাগতম ও অভিনন্দন!</h3>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4 leading-tight tracking-tight px-4">
              {prize}
            </h2>
            <p className="text-eid-emerald font-bold text-xl mb-8 flex items-center gap-2">
              <Sparkles size={20} /> গিফটটি নিয়ে শোরুমে দেখা করুন
            </p>
            
            {prize.includes("শোরুমে") && (
              <div className="bg-eid-gold/5 p-6 rounded-3xl border border-eid-gold/10 mb-8 w-full">
                <p className="text-eid-gold-dark font-semibold text-lg mb-1">মেসার্স সুবর্ণ ট্রেডার্স</p>
                <p className="text-gray-500 text-sm">ভাটিয়াপাড়া, ডিমলা, নীলফামারী।</p>
              </div>
            )}

            <button 
              onClick={onClose}
              className="w-full py-5 bg-gradient-to-r from-eid-gold to-eid-gold-dark rounded-full text-white font-bold text-lg hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_10px_30px_rgba(197,160,89,0.3)]"
            >
              ধন্যবাদ
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

const AdminPanel = ({ coupons, onClose }: { coupons: Coupon[], onClose: () => void }) => {
  const usedCount = coupons.filter(c => localStorage.getItem(`coupon_${c.code}`)).length;
  
  return (
    <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-3xl flex flex-col p-6 sm:p-12 overflow-hidden">
      <div className="flex justify-between items-center mb-10 max-w-5xl mx-auto w-full">
        <h2 className="text-3xl font-bold flex items-center gap-3 text-gray-800">
          <Settings className="text-eid-gold animate-spin-slow" /> কন্ট্রোল প্যানেল
        </h2>
        <button onClick={onClose} className="p-3 hover:bg-gray-100 rounded-full transition-colors">✕</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 max-w-5xl mx-auto w-full">
        {[
          { label: "মোট কুপন", val: coupons.length, color: "text-eid-gold", bg: "bg-eid-gold/5" },
          { label: "ব্যবহৃত", val: usedCount, color: "text-eid-emerald", bg: "bg-eid-emerald/5" },
          { label: "বাকি আছে", val: coupons.length - usedCount, color: "text-blue-600", bg: "bg-blue-50" }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn("p-6 rounded-3xl border border-gray-100 shadow-sm", stat.bg)}
          >
            <p className="text-gray-500 text-sm font-medium mb-1">{stat.label}</p>
            <p className={cn("text-4xl font-black", stat.color)}>{stat.val}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto max-w-5xl mx-auto w-full pr-4 space-y-3 custom-scrollbar">
        {coupons.map((c, i) => {
          const isUsed = localStorage.getItem(`coupon_${c.code}`);
          return (
            <motion.div 
              key={c.code} 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 + i * 0.01 }}
              className={cn(
                "flex justify-between items-center p-5 rounded-2xl border transition-all",
                isUsed ? "bg-eid-emerald/5 border-eid-emerald/20 opacity-60" : "bg-white border-gray-100 shadow-sm"
              )}
            >
              <div className="flex items-center gap-6">
                <span className="font-mono font-black text-2xl text-eid-gold-dark w-16">{c.code}</span>
                <div className="h-8 w-[1px] bg-gray-200 hidden sm:block"></div>
                <span className="text-gray-700 font-medium">{c.prize}</span>
              </div>
              <div className={cn(
                "text-[10px] font-bold uppercase px-3 py-1.5 rounded-full border",
                isUsed ? "bg-eid-emerald text-white border-eid-emerald" : "bg-gray-100 text-gray-500 border-gray-200"
              )}>
                {isUsed ? "ব্যবহৃত" : "অব্যবহৃত"}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default function App() {
  const [couponCode, setCouponCode] = useState("");
  const [error, setError] = useState("");
  const [showGift, setShowGift] = useState(false);
  const [currentPrize, setCurrentPrize] = useState("");
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setError("");

    if (couponCode.length !== 4) {
      setError("দয়া করে ৪ ডিজিটের সঠিক কুপন কোডটি টাইপ করুন।");
      return;
    }

    const found = COUPON_DATA.find(c => c.code === couponCode);
    if (!found) {
      setError("দুঃখিত, আপনার দেওয়া কুপন কোডটি সঠিক পাওয়া যায়নি।");
      return;
    }

    setCurrentPrize(found.prize);
    setShowGift(true);
    localStorage.setItem(`coupon_${couponCode}`, "used");
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-between p-6 sm:p-12 overflow-hidden islamic-pattern font-bengali selection:bg-eid-gold/20">
      
      {/* Premium Decorations */}
      <div className="fixed -top-40 -right-40 text-[320px] text-eid-gold/5 pointer-events-none select-none blur-[4px]">🌙</div>
      <div className="fixed top-20 right-40 text-5xl text-eid-gold/20 animate-pulse-glow pointer-events-none">✨</div>
      <div className="fixed bottom-40 right-10 text-3xl text-eid-gold/10 pointer-events-none animate-bounce">✨</div>
      <div className="fixed bottom-20 left-10 text-7xl floating-lantern text-eid-gold opacity-10">🏮</div>
      <div className="fixed top-40 left-10 text-5xl floating-lantern text-eid-gold opacity-5 animate-float delay-1000">🏮</div>
      <div className="fixed top-20 left-60 text-4xl text-eid-gold/5 pointer-events-none">✨</div>

      {/* Header */}
      <header className="w-full flex flex-col items-center z-10 py-12">
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative group cursor-default mb-10"
        >
          <div className="absolute -inset-16 bg-eid-gold/10 rounded-full blur-[80px] group-hover:bg-eid-gold/20 transition-all duration-1000"></div>
          <h1 className="text-5xl sm:text-8xl font-black text-gray-900 tracking-tighter text-center relative px-8 flex flex-col items-center gap-1">
            মেসার্স <span className="gold-text-gradient drop-shadow-2xl">সুবর্ণ ট্রেডার্স</span>
          </h1>
        </motion.div>
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
          className="premium-address-badge group"
        >
          <MapPin className="text-eid-gold w-5 h-5 animate-bounce" />
          <span className="font-bold tracking-widest text-eid-gold-light">ভাটিয়াপাড়া, ডিমলা, নীলফামারী</span>
          <div className="w-2 h-2 rounded-full bg-eid-gold animate-pulse"></div>
        </motion.div>
      </header>

      {/* Main Hero */}
      <main className="flex-1 flex flex-col items-center justify-center z-10 w-full max-w-5xl py-8 sm:py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12 sm:mb-20 px-4"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1 rounded-full bg-eid-gold/10 text-eid-gold-dark text-sm font-bold animate-fade-in">
             <Sparkles size={16} /> ঈদ স্পেশাল ২০২৬
          </div>
          <h2 className="text-5xl sm:text-8xl font-black text-gray-900 mb-8 leading-[1.1] tracking-tight">
            🌙 পবিত্র ঈদ-উল-আযহা <br className="hidden sm:block"/> <span className="gold-text-gradient">ধামাকা অফার!</span>
          </h2>
          <p className="text-lg sm:text-2xl text-gray-500 font-medium max-w-3xl mx-auto leading-relaxed">
            কোরবানি ঈদ উপলক্ষে আপনাদের জন্য মেসার্স সুবর্ণ ট্রেডার্স নিয়ে এসেছে <span className="text-gray-800 font-bold">আকর্ষণীয় গিফট, ডিসকাউন্ট ও গিফট হ্যাম্পার!</span>
          </p>
        </motion.div>

        {/* Coupon Section */}
        <div className="w-full max-w-2xl px-4">
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="premium-card p-8 sm:p-16 gold-shadow"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-eid-gold-light via-eid-gold to-eid-gold-dark"></div>
            
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-2xl bg-eid-gold/10 flex items-center justify-center text-eid-gold mb-6 rotate-3">
                <Gift size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">আপনার কুপন কোডটি দিন</h3>
              <p className="text-gray-400 text-sm mb-10">আপনার ৪ ডিজিটের কুপন কোডটি দিয়ে নিচের ঘরগুলো পূরণ করুন</p>

              <form onSubmit={handleSubmit} className="w-full">
                <div className="flex justify-center gap-3 sm:gap-6 mb-10">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.input
                      key={i}
                      whileFocus={{ scale: 1.05 }}
                      type="text"
                      maxLength={1}
                      value={couponCode[i] || ""}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, "");
                        if (val) {
                          const newCode = couponCode.split("");
                          newCode[i] = val;
                          setCouponCode(newCode.join(""));
                          if (i < 3) (e.target.nextSibling as HTMLInputElement)?.focus();
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace" && !couponCode[i] && i > 0) {
                          const newCode = couponCode.split("");
                          newCode[i-1] = "";
                          setCouponCode(newCode.join(""));
                          (e.target.previousSibling as HTMLInputElement)?.focus();
                        }
                      }}
                      className={cn(
                        "w-14 h-20 sm:w-20 sm:h-28 bg-gray-50 border-2 rounded-3xl text-center text-4xl sm:text-5xl font-black transition-all outline-none",
                        couponCode[i] ? "border-eid-gold text-eid-gold shadow-lg shadow-eid-gold/10" : "border-gray-100 text-gray-300 focus:border-eid-gold/40"
                      )}
                    />
                  ))}
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-red-50 text-red-500 p-4 rounded-2xl mb-8 flex items-center justify-center gap-2 font-semibold text-sm border border-red-100"
                    >
                      <AlertCircle size={18} /> {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button 
                  type="submit"
                  className="w-full py-5 bg-gray-900 rounded-full text-white font-bold text-xl flex items-center justify-center gap-3 hover:bg-eid-gold transition-all shadow-xl shadow-gray-200 active:scale-95 group"
                >
                  সারপ্রাইজটি দেখুন <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Feature Grids */}
      <section className="w-full max-w-6xl py-12 z-10 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-[32px] flex items-center gap-5 border-white">
            <div className="w-14 h-14 rounded-2xl bg-eid-gold/10 flex items-center justify-center text-eid-gold shadow-inner border border-eid-gold/10">
              <Trophy size={24} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase text-eid-gold-dark tracking-widest pb-1">প্রিমিয়াম গিফট</p>
              <p className="text-gray-800 font-bold text-lg">কফি মগ ও টি-শার্ট</p>
            </div>
          </div>
          <div className="glass p-6 rounded-[32px] flex items-center gap-5 border-white">
            <div className="w-14 h-14 rounded-2xl bg-eid-emerald/10 flex items-center justify-center text-eid-emerald shadow-inner border border-eid-emerald/10">
              <Sparkles size={24} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase text-eid-emerald tracking-widest pb-1">ধামাকা অফার</p>
              <p className="text-gray-800 font-bold text-lg">ওয়ালটন পণ্যে ১০% ডিসকাউন্ট</p>
            </div>
          </div>
          <div className="glass p-6 rounded-[32px] flex items-center gap-5 border-white lg:col-span-1 border-white">
            <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500 shadow-inner">
              <Home size={24} />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase text-gray-500 tracking-widest pb-1">শোরুমে স্বাগতম</p>
              <p className="text-gray-800 font-bold text-lg">সরাসরি দেখা করুন</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full max-w-6xl flex flex-col sm:flex-row justify-between items-center z-10 py-10 border-t border-gray-100 mt-12 gap-6">
        <div className="text-gray-400 text-[11px] font-bold uppercase tracking-[0.2em] space-y-1 text-center sm:text-left">
           <p>© ২০২৬ মেসার্স সুবর্ণ ট্রেডার্স | সর্বস্বত্ব সংরক্ষিত</p>
           <p className="text-gray-300">ডিজাইন ও ডেভেলপমেন্ট বাই এআই স্টুডিও</p>
        </div>
        
        <div className="flex items-center gap-8">
           <button 
             onClick={() => setIsAdminOpen(true)}
             className="text-gray-500 hover:text-eid-gold font-black text-[11px] uppercase tracking-widest transition-colors flex items-center gap-2"
           >
             <Settings size={14} className="animate-spin-slow" /> কন্ট্রোল প্যানেল
           </button>
           <div className="h-6 w-[1px] bg-gray-200"></div>
           <div className="text-right">
              <p className="text-gray-900 font-black text-xs uppercase tracking-wider">ডিমলা, নীলফামারী</p>
           </div>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {showGift && (
          <GiftBoxReveal 
            prize={currentPrize} 
            isOpen={showGift} 
            onClose={() => {
              setShowGift(false);
              setCouponCode("");
            }} 
          />
        )}
        {isAdminOpen && (
          <AdminPanel 
            coupons={COUPON_DATA} 
            onClose={() => setIsAdminOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
