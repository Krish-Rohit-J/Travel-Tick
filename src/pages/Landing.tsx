import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, MapPin, CloudSun, Coffee, Mountain, Camera, Music, Compass, Star } from "lucide-react";
import { useState, useEffect } from "react";

const backgrounds = [
  "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2600&auto=format&fit=crop", // Beach
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2600&auto=format&fit=crop", // Mountain
  "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=2600&auto=format&fit=crop", // Paris / Culture
];

const interests = [
  { label: "Adventure", icon: Mountain },
  { label: "Luxury", icon: Sparkles },
  { label: "Culture", icon: Camera },
  { label: "Food", icon: Coffee },
  { label: "Road Trips", icon: Compass },
  { label: "Nightlife", icon: Music },
];

export default function Landing() {
  const [bgIndex, setBgIndex] = useState(0);

  // Background slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % backgrounds.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-black overflow-hidden font-sans">
      {/* Dynamic Backgrounds */}
      <AnimatePresence mode="popLayout">
        <motion.img
          key={bgIndex}
          src={backgrounds[bgIndex]}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.6, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
      </AnimatePresence>

      {/* Subtle overlay gradient to ensure text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#1c1c1c]/60 via-transparent to-[#1c1c1c]/80" />

      {/* Roamly Orbital Globe Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-[0.15] mix-blend-overlay pointer-events-none w-[800px] h-[800px] animate-orbit">
        <svg viewBox="0 0 100 100" className="w-full h-full text-white" fill="none" stroke="currentColor" strokeWidth="0.5">
          <circle cx="50" cy="50" r="45" />
          <ellipse cx="50" cy="50" rx="20" ry="45" />
          <path d="M5 50h90" strokeDasharray="2 4" />
          <path d="M30 20c-5 10 5 20 0 30-5 10 5 15 10 25" />
          <path d="M60 15c5 5-5 15 5 25 10-5 15 10 5 25" />
          <path d="M35 60 C 45 40, 55 35, 65 30" strokeWidth="1" />
          <circle cx="35" cy="60" r="2" fill="currentColor" stroke="none" />
          <circle cx="65" cy="30" r="2" fill="currentColor" stroke="none" />
        </svg>
      </div>

      {/* Floating Particles Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 container mx-auto px-6 h-screen flex flex-col justify-center pt-20">
        
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-8">
              <Sparkles size={14} className="text-teal-400" /> Introducing Roamly Engine v2.0
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-display font-bold text-white leading-[1.05] tracking-tight mb-8 drop-shadow-2xl">
              Intelligent Journeys. <br/>
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-white to-teal-100">Limitless Discovery</span>
            </h1>
            
            <p className="text-lg md:text-2xl text-white/90 max-w-2xl font-light mb-12 drop-shadow-md leading-relaxed">
              Experience the future of personalized travel. Our advanced AI crafts breathtaking, hyper-personalized itineraries in seconds.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <Link to="/onboarding" className="px-8 py-4 rounded-full bg-white text-[#1c1c1c] font-bold tracking-wide hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center gap-2">
                Plan with Roamly <ArrowRight size={18} className="text-teal-600" />
              </Link>
              <Link to="/recommendations" className="px-8 py-4 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-white font-bold hover:bg-teal-600/20 transition-colors flex items-center gap-2">
                Explore Destinations
              </Link>
              <Link to="/chat" className="px-8 py-4 rounded-full bg-black/40 backdrop-blur-md border border-white/30 text-white font-bold hover:bg-teal-600/20 transition-colors flex items-center gap-2">
                Talk to Assistant
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="hidden md:flex flex-col gap-4"
          >
            <p className="text-xs uppercase tracking-widest text-white/70 font-bold">What excites you?</p>
            <div className="flex gap-3">
              {interests.map((interest, i) => (
                <button key={i} className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm hover:bg-white/20 transition-all flex items-center gap-2">
                  <interest.icon size={14} /> {interest.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Emerging Cards & Widgets Overlay */}
        <div className="absolute right-6 lg:right-20 bottom-12 hidden lg:flex flex-col gap-6 w-80">
          
          {/* Weather Widget */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="glass-dark-overlay p-4 rounded-3xl flex items-center justify-between border-teal-500/20"
          >
            <div className="flex items-center gap-3">
              <CloudSun className="text-teal-400" size={32} />
              <div>
                <p className="text-white font-bold font-display">Santorini, Greece</p>
                <p className="text-white/60 text-xs uppercase tracking-widest font-medium">Perfect time to visit</p>
              </div>
            </div>
            <p className="text-2xl font-display font-bold text-white">24°C</p>
          </motion.div>

          {/* AI Recommendation Preview */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="glass-dark-overlay p-5 rounded-3xl relative overflow-hidden group cursor-pointer border-teal-500/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-teal-800/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex justify-between items-start mb-3 relative z-10">
              <span className="px-2 py-1 bg-white/20 rounded text-[10px] uppercase font-bold text-white tracking-widest flex items-center gap-1">
                <Sparkles size={10} className="text-teal-300" /> 99% Match
              </span>
              <div className="flex text-teal-400"><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /><Star size={12} fill="currentColor" /></div>
            </div>
            <h3 className="text-white font-display font-bold text-xl mb-1 relative z-10">Amalfi Coast Roadtrip</h3>
            <p className="text-white/70 text-xs flex items-center gap-1 relative z-10 uppercase tracking-widest font-medium"><MapPin size={12} className="text-teal-400" /> Italy • 7 Days</p>
          </motion.div>
          
        </div>
      </div>
      
      {/* Down arrow indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white/50 hidden md:block"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-white/0 via-white/50 to-white/0" />
      </motion.div>
    </div>
  );
}
