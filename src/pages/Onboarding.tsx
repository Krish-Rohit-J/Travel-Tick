import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, ArrowRight, ArrowLeft, Loader2, Plane, Mountain, Coffee, Sun, CloudRain, Utensils, Music, Camera } from "lucide-react";

const steps = [
  { id: "budget_duration", title: "Budget & Duration" },
  { id: "style_climate", title: "Style & Climate" },
  { id: "activities", title: "Interests & Activities" },
];

const selectableStyles = [
  { id: "adventure", label: "Adventure", icon: Mountain },
  { id: "luxury", label: "Luxury", icon: Sparkles },
  { id: "cultural", label: "Cultural", icon: Camera },
  { id: "relaxation", label: "Relaxation", icon: Coffee },
];

const selectableClimates = [
  { id: "tropical", label: "Tropical & Warm", icon: Sun },
  { id: "temperate", label: "Temperate", icon: CloudRain },
  { id: "winter", label: "Winter & Snow", icon: Mountain },
];

const selectableActivities = [
  { id: "food", label: "Gastronomy", icon: Utensils },
  { id: "nightlife", label: "Nightlife", icon: Music },
  { id: "nature", label: "Nature Exploring", icon: Mountain },
  { id: "sightseeing", label: "Sightseeing", icon: Camera },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // State
  const [budget, setBudget] = useState(500000);
  const [duration, setDuration] = useState(7);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedClimate, setSelectedClimate] = useState<string>("");
  const [selectedActivities, setSelectedActivities] = useState<string[]>([]);

  const toggleSelection = (setter: any, list: string[], id: string, max?: number) => {
    if (list.includes(id)) {
      setter(list.filter(item => item !== id));
    } else {
      if (max && list.length >= max) return;
      setter([...list, id]);
    }
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleGenerate();
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate AI Generation
    setTimeout(() => {
      navigate('/recommendations');
    }, 3000);
  };

  return (
    <div className="pt-24 min-h-screen flex flex-col relative overflow-hidden">
      <div className="container mx-auto px-6 flex-1 flex flex-col max-w-4xl w-full relative z-10">
        
        {/* Progress Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-display font-bold text-slate-900">Design Your Journey</h1>
            <span className="text-teal-600 font-bold text-sm bg-teal-100 px-4 py-1 rounded-full border border-teal-200">Step {currentStep + 1} of {steps.length}</span>
          </div>
          <div className="flex gap-2">
            {steps.map((_, i) => (
              <div key={i} className="h-1 flex-1 rounded-full bg-slate-200 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: i <= currentStep ? "100%" : "0%" }}
                  className="h-full bg-teal-600"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 relative">
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2"><Sparkles className="text-sky-500"/> What is your total budget?</h2>
                  <div className="glass-card p-8 rounded-3xl">
                    <div className="flex justify-between items-end mb-6">
                      <span className="text-slate-500 text-sm font-medium">INR (₹)</span>
                      <span className="text-4xl font-display font-bold text-slate-900">₹{budget.toLocaleString('en-IN')}</span>
                    </div>
                    <input 
                      type="range" min="50000" max="2000000" step="25000" 
                      value={budget} onChange={(e) => setBudget(parseInt(e.target.value))}
                      className="w-full accent-teal-600 h-2 bg-slate-200 rounded-full appearance-none cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-8">How many days?</h2>
                  <div className="glass-card p-8 rounded-3xl">
                    <div className="flex justify-between items-end mb-6">
                      <span className="text-slate-500 text-sm font-medium">Days</span>
                      <span className="text-4xl font-display font-bold text-slate-900">{duration}</span>
                    </div>
                    <input 
                      type="range" min="3" max="30" step="1" 
                      value={duration} onChange={(e) => setDuration(parseInt(e.target.value))}
                      className="w-full accent-teal-600 h-2 bg-slate-200 rounded-full appearance-none cursor-pointer"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-8">Select Travel Styles (Up to 2)</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectableStyles.map((style) => {
                      const isSelected = selectedStyles.includes(style.id);
                      return (
                        <button
                          key={style.id}
                          onClick={() => toggleSelection(setSelectedStyles, selectedStyles, style.id, 2)}
                          className={`p-6 rounded-2xl flex flex-col items-center gap-4 transition-all duration-300 ${isSelected ? 'bg-teal-50 border-teal-600 border glow-ai' : 'glass-card hover:bg-slate-50'}`}
                        >
                          <style.icon size={24} className={isSelected ? "text-teal-600" : "text-slate-400"} />
                          <span className={`font-medium text-sm ${isSelected ? 'text-teal-800' : 'text-slate-600'}`}>{style.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-8">Preferred Climate</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {selectableClimates.map((climate) => {
                      const isSelected = selectedClimate === climate.id;
                      return (
                        <button
                          key={climate.id}
                          onClick={() => setSelectedClimate(climate.id)}
                          className={`p-6 rounded-2xl flex items-center gap-4 transition-all duration-300 ${isSelected ? 'bg-teal-50 border-teal-600 border glow-ai' : 'glass-card hover:bg-slate-50'}`}
                        >
                          <div className={`p-3 rounded-xl ${isSelected ? 'bg-teal-100' : 'bg-slate-100'}`}>
                            <climate.icon size={20} className={isSelected ? "text-teal-600" : "text-slate-400"} />
                          </div>
                          <span className={`font-medium ${isSelected ? 'text-teal-800' : 'text-slate-600'}`}>{climate.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-12"
              >
                <div>
                  <h2 className="text-xl font-bold text-slate-800 mb-8">What excites you? (Select multiple)</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectableActivities.map((act) => {
                      const isSelected = selectedActivities.includes(act.id);
                      return (
                        <button
                          key={act.id}
                          onClick={() => toggleSelection(setSelectedActivities, selectedActivities, act.id)}
                          className={`p-6 rounded-2xl flex flex-col items-center text-center gap-4 transition-all duration-300 ${isSelected ? 'bg-teal-50 border-teal-600 border glow-border shadow-md' : 'glass-card hover:bg-slate-50'}`}
                        >
                          <act.icon size={24} className={isSelected ? "text-teal-600" : "text-slate-400"} />
                          <span className={`font-medium text-sm ${isSelected ? 'text-teal-800' : 'text-slate-600'}`}>{act.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="glass-panel p-8 rounded-3xl flex items-start gap-6 border-teal-200 bg-teal-50/50">
                  <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center shrink-0">
                    <Sparkles className="text-teal-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold font-display text-lg text-slate-900 mb-2">Roamly Engine Ready</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">Our proprietary AI model will analyze millions of data points across global destinations, flight routes, and local experiences to craft your perfect itinerary.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Navigation */}
        <div className="py-8 border-t border-slate-200 mt-12 flex justify-between items-center">
          <button 
            onClick={() => setCurrentStep(prev => prev - 1)}
            disabled={currentStep === 0 || isGenerating}
            className="px-6 py-3 rounded-full font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all disabled:opacity-0"
          >
            <ArrowLeft size={18} className="inline mr-2" /> Back
          </button>
          
          <button 
            onClick={handleNext}
            disabled={isGenerating}
            className="px-8 py-4 rounded-full bg-[#1c1c1c] text-white font-bold tracking-wide hover:shadow-xl hover:-translate-y-1 hover:bg-teal-700 transition-all flex items-center gap-2 disabled:opacity-50 disabled:hover:translate-y-0"
          >
            {isGenerating ? (
              <><Loader2 className="animate-spin" size={18} /> Generating Roamly Itinerary...</>
            ) : currentStep === steps.length - 1 ? (
              <><Sparkles size={18} className="text-teal-300" /> Generate Journey</>
            ) : (
              <>Continue <ArrowRight size={18} /></>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
