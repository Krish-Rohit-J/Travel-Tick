import { motion } from "motion/react";
import { Sparkles, MapPin, Calendar, Wallet, CloudSun, CheckCircle2, ChevronRight, Share2, Heart, Download } from "lucide-react";
import { allDestinations } from "../data/destinations";

const StatWidget = ({ icon: Icon, label, value, sub }: any) => (
  <div className="glass-card p-6 rounded-[2rem] flex items-start gap-4">
    <div className="p-3 rounded-xl bg-slate-100 text-sky-500 border border-slate-200">
      <Icon size={20} />
    </div>
    <div>
      <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1 font-bold">{label}</p>
      <p className="text-xl font-display font-bold text-slate-900">{value}</p>
      {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
    </div>
  </div>
);

export default function Recommendations() {
  const trip = allDestinations[4]; // Kyoto as demo

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-widest mb-4">
              <Sparkles size={12} /> Roamly Match: 98%
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-[#1c1c1c]">Your Roamly <br/> <span className="text-gradient-ai">Master Plan</span></h1>
          </div>
          <div className="flex gap-3">
            <button className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:text-teal-600 transition-colors text-slate-600"><Heart size={18} /></button>
            <button className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:text-teal-600 transition-colors text-slate-600"><Share2 size={18} /></button>
            <button className="px-6 py-3 rounded-full bg-[#1c1c1c] text-white font-bold tracking-wide hover:shadow-lg hover:-translate-y-1 hover:bg-teal-700 transition-all flex items-center gap-2">
              <Download size={18} /> Export PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Hero Destination */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative h-[400px] rounded-[2.5rem] overflow-hidden shadow-xl"
            >
              <img src={trip.image} alt={trip.city} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-10">
                <p className="text-sky-300 text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2"><MapPin size={14}/> {trip.country}</p>
                <h2 className="text-5xl font-display font-bold text-white mb-4">{trip.city}</h2>
                <div className="flex gap-4">
                  {trip.highlights.slice(0, 3).map((h, i) => (
                    <span key={i} className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs text-white font-medium shadow-sm">{h}</span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Explainable AI */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-8 rounded-[2.5rem] relative overflow-hidden border-teal-100"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full blur-[80px]" />
              <h3 className="text-lg font-bold font-display text-slate-800 mb-6 flex items-center gap-2">
                <Sparkles className="text-teal-600" size={20} /> Why Roamly selected {trip.city}
              </h3>
              <div className="grid md:grid-cols-2 gap-6 relative z-10">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                  <p className="text-sm text-slate-600 leading-relaxed">Matches your strong preference for <strong className="text-slate-900">Cultural Heritage</strong> and <strong className="text-slate-900">Nature Exploring</strong>.</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                  <p className="text-sm text-slate-600 leading-relaxed">Optimal weather condition during your selected travel dates (Avg 22°C).</p>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                  <p className="text-sm text-slate-600 leading-relaxed">Fits comfortably within your ₹5,00,000 budget including luxury stays.</p>
                </div>
              </div>
            </motion.div>

            {/* Itinerary */}
            <div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-6">Day-by-Day Itinerary</h3>
              <div className="space-y-4">
                {trip.itinerary.map((day, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    key={i} 
                    className="glass-card p-6 rounded-[2rem] flex gap-6 hover:bg-white transition-colors cursor-pointer group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 flex flex-col items-center justify-center shrink-0 border border-slate-200 group-hover:border-teal-500 transition-colors">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest leading-none font-bold">Day</span>
                      <span className="text-xl font-display font-bold text-slate-800 leading-none mt-1">{day.day}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold font-display text-lg text-slate-800 mb-2 group-hover:text-teal-700 transition-colors">{day.title}</h4>
                      <p className="text-sm text-slate-500 leading-relaxed">{day.description}</p>
                    </div>
                    <div className="hidden md:flex items-center text-slate-300 group-hover:text-teal-600">
                      <ChevronRight />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4">
              <StatWidget icon={Wallet} label="Total Est." value={`₹${trip.price.toLocaleString('en-IN')}`} sub="Under budget" />
              <StatWidget icon={Calendar} label="Duration" value="7 Days" sub="Perfect length" />
              <StatWidget icon={CloudSun} label="Weather" value="22°C" sub="Sunny / Clear" />
              <StatWidget icon={MapPin} label="Flights" value="1 Stop" sub="14h 20m" />
            </div>

            {/* Interactive Map Placeholder */}
            <div className="glass-card rounded-[2rem] overflow-hidden relative h-[300px] shadow-lg border-teal-100">
              <div className="absolute inset-0 bg-[#e2e8f0] opacity-30" />
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <MapPin size={40} className="text-teal-600 animate-bounce mb-4 drop-shadow-md" />
                <span className="text-sm font-bold text-slate-800 tracking-widest uppercase">Interactive Map view</span>
                <span className="text-[10px] text-slate-500 mt-2 font-medium">Powered by Roamly Maps Engine</span>
              </div>
            </div>

            {/* CTA */}
            <div className="glass-panel p-8 rounded-[2.5rem] border-teal-200 text-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-[40px]" />
               <h3 className="font-display font-bold text-[#1c1c1c] text-xl mb-2 relative z-10">Ready to Book?</h3>
               <p className="text-sm text-slate-500 mb-6 relative z-10">Our partner agencies have live availability for this exact itinerary.</p>
               <button className="relative z-10 w-full py-4 rounded-full bg-[#1c1c1c] hover:bg-teal-700 text-white font-bold tracking-wide hover:shadow-xl hover:-translate-y-1 transition-all">
                 Proceed to Checkout
               </button>
               <p className="text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold relative z-10">Secure Booking</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
