import { motion } from "motion/react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Filter, Star, MapPin, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { allDestinations } from "../data/destinations";

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || "All";
  const initialQuery = searchParams.get('q') || "";
  const initialBudget = searchParams.get('budget') ? parseInt(searchParams.get('budget')!) : Infinity;

  const [filter, setFilter] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [budget, setBudget] = useState(initialBudget);

  useEffect(() => {
    if (searchParams.get('category')) setFilter(searchParams.get('category')!);
    if (searchParams.get('q')) setSearchQuery(searchParams.get('q')!);
    if (searchParams.get('budget')) setBudget(parseInt(searchParams.get('budget')!));
  }, [searchParams]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (e.target.value) newParams.set('q', e.target.value);
      else newParams.delete('q');
      return newParams;
    });
  };

  const handleFilterClick = (f: string) => {
    setFilter(f);
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (f !== "All") newParams.set('category', f);
      else newParams.delete('category');
      return newParams;
    });
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const numVal = val ? parseInt(val) : Infinity;
    setBudget(numVal);
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      if (val) newParams.set('budget', val);
      else newParams.delete('budget');
      return newParams;
    });
  };

  const filteredDestinations = allDestinations.filter(d => {
    const matchCategory = filter === "All" || d.category === filter;
    const matchSearch = d.city.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        d.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchBudget = d.price <= budget;
    return matchCategory && matchSearch && matchBudget;
  });

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h1 className="text-6xl font-display uppercase tracking-widest mb-6">Explore <span className="text-gradient-blue">Destinations</span></h1>
          <p className="text-white/40 max-w-2xl">Browse our curated selection of the world's most cinematic locations.</p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 mb-12 items-center justify-between">
          <div className="flex flex-wrap gap-4">
            {["All", "Adventure", "Relaxation", "Luxury", "Romantic", "Culture"].map(f => (
              <button 
                key={f}
                onClick={() => handleFilterClick(f)}
                className={`px-6 py-2 rounded-full border text-xs uppercase tracking-widest transition-all ${filter === f ? "bg-blue-500 border-blue-500 text-white" : "border-white/10 text-white/40 hover:border-white/30"}`}
              >
                {f}
              </button>
            ))}
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <select 
              value={budget === Infinity ? "" : budget} 
              onChange={handleBudgetChange}
              className="bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm outline-none focus:border-blue-400/50 appearance-none text-white/80"
            >
              <option className="bg-black text-white" value="">Any Budget</option>
              <option className="bg-black text-white" value="100000">Under ₹1,00,000</option>
              <option className="bg-black text-white" value="200000">Under ₹2,00,000</option>
              <option className="bg-black text-white" value="300000">Under ₹3,00,000</option>
            </select>

            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input 
                type="text" 
                placeholder="Search..." 
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-3 text-sm outline-none focus:border-blue-400/50" 
              />
            </div>
          </div>
        </div>

        {filteredDestinations.length === 0 ? (
          <div className="text-center py-20 text-white/40 uppercase tracking-widest text-sm">
            No destinations found matching your criteria.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredDestinations.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer"
              >
                <Link to={`/trip/${d.id}`}>
                  <img src={d.image} alt={d.city} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute top-6 right-6 glass px-3 py-1 rounded-full flex items-center gap-2">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-[10px] font-bold">{d.rating}</span>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full p-8">
                    <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-1">{d.country}</p>
                    <h3 className="text-3xl font-display mb-4">{d.city}</h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold">₹{d.price.toLocaleString('en-IN')}</span>
                      <button className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-blue-500 transition-colors">
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
