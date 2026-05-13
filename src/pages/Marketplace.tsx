import { motion } from "motion/react";
import { Sparkles, MapPin, Star, Users, ArrowRight, Clock, ShieldCheck, Flame } from "lucide-react";

const trendingPackages = [
  {
    id: 1,
    city: "Santorini",
    country: "Greece",
    title: "Aegean Luxury Escape",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800&auto=format&fit=crop",
    duration: "5 Days / 4 Nights",
    price: 345000,
    rating: 4.9,
    bookings: 1240,
    category: "Luxury",
    demand: "High Demand",
    aiMatch: "98%"
  },
  {
    id: 2,
    city: "Bali",
    country: "Indonesia",
    title: "Ubud Jungle Wellness",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
    duration: "7 Days / 6 Nights",
    price: 185000,
    rating: 4.8,
    bookings: 3105,
    category: "Wellness",
    demand: "Trending Now",
    aiMatch: "95%"
  },
  {
    id: 3,
    city: "Dubai",
    country: "UAE",
    title: "Arabian Nights Explorer",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop",
    duration: "4 Days / 3 Nights",
    price: 210000,
    rating: 4.7,
    bookings: 2890,
    category: "Luxury",
    demand: "Peak Season",
    aiMatch: "92%"
  },
  {
    id: 4,
    city: "Kyoto",
    country: "Japan",
    title: "Zen Gardens & Heritage",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop",
    duration: "8 Days / 7 Nights",
    price: 420000,
    rating: 5.0,
    bookings: 856,
    category: "Culture",
    demand: "Selling Fast",
    aiMatch: "99%"
  },
  {
    id: 5,
    city: "Malé",
    country: "Maldives",
    title: "Overwater Villa Retreat",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    duration: "6 Days / 5 Nights",
    price: 850000,
    rating: 4.9,
    bookings: 432,
    category: "Luxury",
    demand: "Exclusive",
    aiMatch: "96%"
  },
  {
    id: 6,
    city: "Paris",
    country: "France",
    title: "Romantic Parisian Lights",
    image: "https://images.unsplash.com/photo-1502602898657-3e907fa00589?q=80&w=800&auto=format&fit=crop",
    duration: "5 Days / 4 Nights",
    price: 290000,
    rating: 4.8,
    bookings: 5120,
    category: "Romance",
    demand: "Classic",
    aiMatch: "94%"
  }
];

export default function Marketplace() {
  return (
    <div className="pt-32 pb-20 min-h-screen bg-[#faf9f6]">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 relative">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold uppercase tracking-widest mb-4 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-600"></span>
              </span>
              Updated in real time
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-[#1c1c1c] tracking-tight">AI-Powered <br/> <span className="italic text-teal-700">Trending Destinations</span></h1>
            <p className="text-[#4a4a4a] mt-4 max-w-xl leading-relaxed">Discover the world's most sought-after experiences, algorithmically curated based on global booking momentum, seasonal demand, and Roamly's intelligent forecasting.</p>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:border-teal-600 hover:text-teal-600 transition-colors text-[#1c1c1c]">
              <ArrowRight size={18} className="rotate-180" />
            </button>
            <button className="w-10 h-10 rounded-full bg-[#1c1c1c] text-white flex items-center justify-center hover:bg-teal-700 transition-colors shadow-md">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div className="relative -mx-6 px-6 pb-12 overflow-x-auto scrollbar-hide">
          <div className="flex gap-8 w-max">
            {trendingPackages.map((pkg, index) => (
              <motion.div 
                key={pkg.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                className="w-[380px] bg-white rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(13,148,136,0.1)] border border-slate-100 transition-all duration-500 group relative"
              >
                {/* Image Section */}
                <div className="relative h-[260px] overflow-hidden">
                  <div className="absolute inset-0 bg-teal-900/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500" />
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-20">
                    <div className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full flex items-center gap-1.5 shadow-sm">
                      <Flame size={12} className="text-orange-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#1c1c1c]">{pkg.demand}</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/20">
                      <Sparkles size={14} className="text-teal-300" />
                    </div>
                  </div>

                  {/* Image Content Bottom */}
                  <div className="absolute bottom-4 left-4 right-4 z-20">
                    <p className="text-white/80 text-xs uppercase tracking-widest font-bold mb-1 flex items-center gap-1"><MapPin size={12} className="text-teal-400" /> {pkg.city}, {pkg.country}</p>
                    <h3 className="text-2xl font-display font-bold text-white leading-tight">{pkg.title}</h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6 pb-6 border-b border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1.5">
                        <Star size={14} className="text-orange-400 fill-orange-400" />
                        <span className="font-bold text-[#1c1c1c] text-sm">{pkg.rating}</span>
                      </div>
                      <div className="w-[1px] h-4 bg-slate-200" />
                      <div className="flex items-center gap-1.5 text-[#4a4a4a]">
                        <Users size={14} />
                        <span className="text-xs font-medium">{pkg.bookings} booked</span>
                      </div>
                    </div>
                    <div className="px-2 py-1 bg-teal-50 text-teal-700 rounded text-[10px] font-bold uppercase tracking-widest">
                      {pkg.category}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-[#4a4a4a] text-xs font-medium flex items-center gap-1.5 mb-1"><Clock size={12} /> {pkg.duration}</p>
                      <div className="flex items-end gap-1">
                        <span className="text-xs text-slate-400 font-medium mb-1">from</span>
                        <span className="text-xl font-bold text-[#1c1c1c]">₹{pkg.price.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest mb-1 flex items-center justify-end gap-1"><ShieldCheck size={12} /> Roamly Pick</p>
                      <p className="text-xs text-slate-500 font-medium">{pkg.aiMatch} AI Match</p>
                    </div>
                  </div>

                  <button className="w-full py-3.5 rounded-full border border-slate-200 text-[#1c1c1c] font-bold text-sm flex items-center justify-center gap-2 group-hover:bg-teal-600 group-hover:border-teal-600 group-hover:text-white transition-all duration-300">
                    Explore Package <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Floating Teal Accent Indicator (Design Element) */}
        <div className="flex justify-center gap-2 mt-4">
          <div className="w-8 h-1.5 rounded-full bg-teal-600" />
          <div className="w-2 h-1.5 rounded-full bg-slate-200" />
          <div className="w-2 h-1.5 rounded-full bg-slate-200" />
          <div className="w-2 h-1.5 rounded-full bg-slate-200" />
        </div>

      </div>
    </div>
  );
}
