import { motion } from "motion/react";
import { User, MapPin, Brain, Shield, Award, Calendar, ChevronRight, Settings } from "lucide-react";

export default function Profile() {
  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Sidebar / Identity */}
          <div className="space-y-8">
            <div className="glass-panel p-8 rounded-[2.5rem] text-center relative overflow-hidden shadow-lg border-teal-100">
              <div className="absolute top-0 left-0 w-full h-32 bg-teal-50" />
              <div className="relative z-10">
                <div className="w-28 h-28 mx-auto rounded-full bg-white p-2 mb-4 border border-teal-100 shadow-xl">
                  <div className="w-full h-full rounded-full bg-slate-50 flex items-center justify-center">
                    <User size={40} className="text-teal-200" />
                  </div>
                </div>
                <h2 className="text-2xl font-display font-bold text-slate-900">Alex Johnson</h2>
                <p className="text-sm text-slate-500 mb-6">alex.j@example.com</p>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-widest shadow-sm">
                  <Award size={14} className="text-teal-600" /> Global Explorer Level 4
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl">
              <h3 className="font-bold mb-4 uppercase tracking-widest text-xs text-slate-500">Account</h3>
              <div className="space-y-2">
                {['Personal Information', 'Payment Methods', 'Privacy & Security', 'Notification Preferences'].map((item, i) => (
                  <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors text-sm text-slate-700 font-medium">
                    <span className="flex items-center gap-3"><Settings size={16} className="text-slate-400" /> {item}</span>
                    <ChevronRight size={16} className="text-slate-300" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* AI Memory Core */}
            <div className="glass-panel p-8 rounded-[2.5rem] glow-border relative overflow-hidden shadow-xl border-teal-200">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-teal-50 rounded-full blur-[80px]" />
              <div className="flex items-start gap-4 mb-8 relative z-10">
                <div className="p-3 rounded-2xl bg-teal-600 text-white shadow-lg">
                  <Brain size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-slate-900">Roamly Memory Core</h3>
                  <p className="text-slate-500 text-sm mt-1">Roamly learns your preferences to craft perfect itineraries.</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 relative z-10">
                <div className="p-5 rounded-2xl bg-white/60 border border-slate-100 shadow-sm">
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-bold">Preferred Travel Style</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">Luxury</span>
                    <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-200">Cultural Heritage</span>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-white/60 border border-slate-100 shadow-sm">
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-bold">Dietary & Food</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-200">Vegetarian</span>
                    <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200">Fine Dining</span>
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-white/60 border border-slate-100 shadow-sm md:col-span-2">
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-3 font-bold">Behavioral Insights</p>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium">
                    You tend to book 5-day trips primarily during the Winter season. You prioritize direct flights and 5-star accommodations with spa facilities. You dislike early morning departures.
                  </p>
                </div>
              </div>
            </div>

            {/* Travel History */}
            <div>
              <h3 className="text-xl font-display font-bold mb-6 text-slate-900">Travel History</h3>
              <div className="space-y-4">
                {[
                  { city: "Paris, France", date: "Dec 2025", status: "Completed", rating: 5 },
                  { city: "Tokyo, Japan", date: "Oct 2025", status: "Completed", rating: 4 },
                  { city: "New York, USA", date: "Mar 2025", status: "Completed", rating: 5 },
                ].map((trip, i) => (
                  <div key={i} className="glass-card p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4 group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200">
                        <MapPin className="text-slate-400" />
                      </div>
                      <div>
                        <h4 className="font-bold font-display text-lg text-slate-800 group-hover:text-teal-600 transition-colors">{trip.city}</h4>
                        <p className="text-xs text-slate-500 flex items-center gap-2 font-medium"><Calendar size={12}/> {trip.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 md:gap-8 border-t md:border-t-0 border-slate-100 pt-4 md:pt-0 mt-4 md:mt-0">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, j) => (
                          <Shield key={j} size={14} className={j < trip.rating ? "text-teal-600" : "text-slate-200"} />
                        ))}
                      </div>
                      <span className="px-3 py-1 rounded-full bg-slate-100 text-xs text-slate-600 font-bold border border-slate-200">{trip.status}</span>
                      <button className="text-xs text-teal-600 font-bold hover:underline opacity-0 group-hover:opacity-100 transition-opacity">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
