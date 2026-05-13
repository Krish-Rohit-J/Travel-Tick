import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { Send, Mic, Image as ImageIcon, Sparkles, MapPin, Star, Users, ArrowRight, Clock, ShieldCheck, Flame, Compass, Sun, Map, Wallet, ShieldAlert, Coffee, Hotel, Plane, Calendar, CheckCircle2 } from "lucide-react";

type Destination = { id: number; city: string; country: string; title: string; imageKeyword: string; image?: string; duration: string; price: number; rating: number; bookings: number; aiMatch: string; demand: string; category: string; };
type ItineraryDay = { day: number; title: string; description: string; type: "arrival" | "exploration" | "adventure" | "wellness" | "cultural" | "departure"; icon: any; };
type Insight = { id: string; title: string; desc: string; icon: any; color: string; bg: string; };

type RichResponse = {
  text: string;
  intro?: string;
  destinations?: Destination[];
  itinerary?: ItineraryDay[];
  insights?: Insight[];
  metrics?: { satisfaction: string; savings: string; trending: string };
};

type Message = {
  id: number;
  sender: 'user' | 'ai';
  text: string;
  displayedText?: string; // For streaming simulation
  isTyping?: boolean;
  thinkingProgress?: number;
  thinkingPhrase?: string;
  richData?: RichResponse;
};

const THINKING_PHRASES = [
  "Analyzing your travel personality...",
  "Scanning global travel trends...",
  "Comparing weather and seasonal demand...",
  "Matching premium experiences...",
  "Building your personalized journey..."
];

const SUGGESTION_CHIPS = [
  "Optimize for budget",
  "Add adventure activities",
  "Make it family friendly",
  "Show luxury alternatives",
  "Find hidden gems",
  "Compare destinations",
  "Generate full itinerary"
];

// Mock Data for "Bali" query
const baliDestinations: Destination[] = [
  { id: 1, city: "Ubud", country: "Indonesia", title: "Jungle Wellness Retreat", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop", duration: "5 Days", price: 185000, rating: 4.9, bookings: 1205, aiMatch: "99%", demand: "Trending", category: "Wellness" },
  { id: 2, city: "Uluwatu", country: "Indonesia", title: "Cliffside Luxury Escape", image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?q=80&w=800&auto=format&fit=crop", duration: "4 Days", price: 210000, rating: 4.8, bookings: 890, aiMatch: "95%", demand: "High Demand", category: "Luxury" }
];

const baliItinerary: ItineraryDay[] = [
  { day: 1, title: "VIP Arrival & Acclimation", description: "Private helicopter transfer to your jungle resort. Evening holistic spa treatment.", type: "arrival", icon: Plane },
  { day: 2, title: "Cultural Heart of Ubud", description: "Private tour of water temples and rice terraces with a local historian.", type: "cultural", icon: Compass },
  { day: 3, title: "Waterfall Adventure", description: "Guided trek to hidden waterfalls followed by a gourmet jungle picnic.", type: "adventure", icon: Map },
  { day: 4, title: "Mindfulness & Yoga", description: "Sunrise yoga overlooking the valley. Afternoon organic cooking masterclass.", type: "wellness", icon: Sun },
  { day: 5, title: "Departure", description: "Farewell breakfast and private transfer to Denpasar International Airport.", type: "departure", icon: Calendar },
];

const baliInsights: Insight[] = [
  { id: '1', title: "Perfect Weather", desc: "Sunny, 28°C avg. Minimal rainfall expected.", icon: Sun, color: "text-orange-500", bg: "bg-orange-50" },
  { id: '2', title: "Crowd Density", desc: "Moderate. Shoulder season offers exclusivity.", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
  { id: '3', title: "Budget Optimized", desc: "Flight drops saved you ₹24,000.", icon: Wallet, color: "text-green-500", bg: "bg-green-50" },
  { id: '4', title: "Safety Assured", desc: "Low risk. Trusted partners only.", icon: ShieldAlert, color: "text-teal-500", bg: "bg-teal-50" },
];

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, sender: 'ai', text: "Welcome to Roamly. I am your personal AI travel concierge powered by Google Gemini. How can I craft your next journey today?", displayedText: "Welcome to Roamly. I am your personal AI travel concierge powered by Google Gemini. How can I craft your next journey today?" }
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [thinkingState, setThinkingState] = useState({ progress: 0, phrase: "" });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing, thinkingState]);

  const simulateTextStreaming = (msgId: number, fullText: string, richData: RichResponse) => {
    let currentLength = 0;
    const interval = setInterval(() => {
      currentLength += 2; // Speed of typing
      if (currentLength >= fullText.length) {
        clearInterval(interval);
        // Once text is done, attach rich data
        setMessages(prev => prev.map(m => m.id === msgId ? { ...m, displayedText: fullText, richData } : m));
      } else {
        setMessages(prev => prev.map(m => m.id === msgId ? { ...m, displayedText: fullText.substring(0, currentLength) } : m));
      }
    }, 15);
  };

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isProcessing) return;
    
    const newUserMsg: Message = { id: Date.now(), sender: 'user', text, displayedText: text };
    setMessages(prev => [...prev, newUserMsg]);
    setInput("");
    setIsProcessing(true);

    // Simulate thinking process UI while waiting for API
    let step = 0;
    const thinkingInterval = setInterval(() => {
      setThinkingState({
        progress: Math.min((step / THINKING_PHRASES.length) * 100, 95),
        phrase: THINKING_PHRASES[step % THINKING_PHRASES.length]
      });
      step++;
    }, 1200);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text,
          history: messages.map(m => ({ sender: m.sender, text: m.text }))
        })
      });

      clearInterval(thinkingInterval);
      
      if (!response.ok) throw new Error("API request failed");
      
      const data: RichResponse = await response.json();
      
      // Process images via Picsum using keyword
      if (data.destinations) {
        data.destinations = data.destinations.map(d => ({
          ...d,
          image: `https://picsum.photos/seed/${encodeURIComponent(d.imageKeyword || d.city)}/800/600`
        }));
      }

      const aiMsgId = Date.now() + 1;
      const aiMsg: Message = {
        id: aiMsgId,
        sender: 'ai',
        text: data.text,
        displayedText: "",
        richData: undefined // Will be populated after streaming text
      };
      
      setIsProcessing(false);
      setThinkingState({ progress: 0, phrase: "" });
      setMessages(prev => [...prev, aiMsg]);
      
      // Begin text streaming effect
      simulateTextStreaming(aiMsgId, data.text, data);

    } catch (error) {
      clearInterval(thinkingInterval);
      setIsProcessing(false);
      setThinkingState({ progress: 0, phrase: "" });
      
      const errorMsg: Message = {
        id: Date.now() + 1,
        sender: 'ai',
        text: "I'm currently experiencing high demand. Please try asking again in a moment.",
        displayedText: "I'm currently experiencing high demand. Please try asking again in a moment."
      };
      setMessages(prev => [...prev, errorMsg]);
    }
  };

  return (
    <div className="pt-24 h-screen flex flex-col bg-[#faf9f6]">
      <div className="container mx-auto px-4 md:px-6 flex-1 flex flex-col max-w-6xl overflow-hidden pb-6 relative">
        
        {/* Background Watermark Map Elements */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-20 mix-blend-multiply">
          <svg viewBox="0 0 1000 500" className="w-full h-full text-slate-300" strokeDasharray="5 5" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M100 250 Q 300 100 500 250 T 900 250" className="animate-[dash_20s_linear_infinite]" />
            <circle cx="100" cy="250" r="4" fill="currentColor" />
            <circle cx="500" cy="250" r="4" fill="currentColor" />
            <circle cx="900" cy="250" r="4" fill="currentColor" />
          </svg>
        </div>

        {/* Header */}
        <div className="flex items-center gap-4 pb-6 border-b border-slate-200 shrink-0 relative z-10 bg-[#faf9f6]/90 backdrop-blur-md">
          <div className="w-14 h-14 rounded-full bg-teal-600 flex items-center justify-center shadow-lg shadow-teal-200/50">
            <Sparkles className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold text-slate-900">Roamly Assistant</h1>
            <p className="text-xs text-slate-500 flex items-center gap-2 font-bold tracking-widest uppercase mt-1">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" /> Live Intelligence
            </p>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto py-8 space-y-8 scrollbar-hide relative z-10">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {msg.sender === 'user' ? (
                  <div className="max-w-[85%] md:max-w-[50%] p-6 rounded-[2rem] rounded-tr-sm bg-[#1c1c1c] text-white shadow-xl">
                    <p className="text-lg font-medium leading-relaxed">{msg.text}</p>
                  </div>
                ) : (
                  <div className="w-full max-w-[95%]">
                    {/* Basic Intro Text */}
                    {msg.displayedText && (
                      <div className="p-6 rounded-[2rem] rounded-tl-sm glass-panel border-teal-100 mb-4 inline-block shadow-md">
                        <p className="text-slate-800 text-lg leading-relaxed">
                          {msg.displayedText}
                          {msg.displayedText !== msg.text && <span className="inline-block w-2 h-4 ml-1 bg-teal-500 animate-pulse" />}
                        </p>
                      </div>
                    )}

                    {/* Rich Response Content */}
                    {msg.richData && (
                      <div className="space-y-8">
                        {/* Intro Insight */}
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-start gap-4">
                           <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                             <Sparkles size={18} className="text-teal-600" />
                           </div>
                           <p className="text-lg text-slate-700 font-medium leading-relaxed pt-1">
                             {msg.richData.intro}
                           </p>
                        </motion.div>

                        {/* Destinations Carousel */}
                        {msg.richData.destinations && (
                          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4">
                            {msg.richData.destinations.map(dest => (
                              <div key={dest.id} className="min-w-[320px] w-[320px] glass-panel rounded-3xl overflow-hidden shadow-lg border-teal-100 group cursor-pointer">
                                <div className="h-48 relative overflow-hidden">
                                  <img src={dest.image} alt={dest.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                  <div className="absolute top-3 right-3 px-2 py-1 bg-white/20 backdrop-blur-md rounded text-[10px] uppercase font-bold text-white flex items-center gap-1">
                                    <Sparkles size={10} className="text-teal-300" /> {dest.aiMatch} Match
                                  </div>
                                  <div className="absolute bottom-4 left-4">
                                    <h4 className="text-white font-display font-bold text-xl leading-tight">{dest.title}</h4>
                                    <p className="text-teal-300 text-xs uppercase tracking-widest font-bold">{dest.city}, {dest.country}</p>
                                  </div>
                                </div>
                                <div className="p-5">
                                  <div className="flex justify-between items-center mb-4">
                                    <div className="flex flex-col">
                                      <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Duration</span>
                                      <span className="text-sm font-medium text-slate-800">{dest.duration}</span>
                                    </div>
                                    <div className="flex flex-col items-end">
                                      <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Starting at</span>
                                      <span className="text-lg font-bold text-[#1c1c1c]">₹{dest.price.toLocaleString('en-IN')}</span>
                                    </div>
                                  </div>
                                  <button className="w-full py-3 rounded-full bg-[#1c1c1c] text-white text-sm font-bold hover:bg-teal-700 transition-colors">
                                    Select Journey
                                  </button>
                                </div>
                              </div>
                            ))}
                          </motion.div>
                        )}

                        {/* Itinerary & Insights Grid */}
                        <div className="grid lg:grid-cols-3 gap-6">
                          
                          {/* Timeline */}
                          {msg.richData.itinerary && (
                            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="lg:col-span-2 glass-panel p-8 rounded-3xl border-teal-100 shadow-lg">
                              <h3 className="font-display font-bold text-2xl text-slate-900 mb-8 flex items-center gap-2"><MapPin className="text-teal-600" /> Day-by-Day Master Plan</h3>
                              <div className="space-y-6">
                                {msg.richData.itinerary.map((day, idx) => (
                                  <div key={idx} className="flex gap-4 group">
                                    <div className="flex flex-col items-center">
                                      <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center text-slate-500 group-hover:bg-teal-600 group-hover:text-white transition-colors relative z-10">
                                        <MapPin size={16} />
                                      </div>
                                      {idx !== msg.richData!.itinerary!.length - 1 && (
                                        <div className="w-[2px] h-full bg-slate-200 mt-2 group-hover:bg-teal-200 transition-colors" />
                                      )}
                                    </div>
                                    <div className="pb-6 pt-1 flex-1">
                                      <p className="text-[10px] uppercase tracking-widest font-bold text-teal-600 mb-1">Day {day.day} • {day.type}</p>
                                      <h4 className="text-lg font-bold text-slate-900 mb-1">{day.title}</h4>
                                      <p className="text-sm text-slate-600 leading-relaxed">{day.description}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}

                          {/* AI Insights & Metrics */}
                          <div className="space-y-6">
                            {msg.richData.metrics && (
                              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="glass-panel p-6 rounded-3xl bg-teal-900 text-white shadow-xl relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 w-32 h-32 bg-teal-500 rounded-full blur-[40px] opacity-50" />
                                <h4 className="font-bold uppercase tracking-widest text-xs text-teal-300 mb-4 flex items-center gap-2">
                                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Live Metrics
                                </h4>
                                <div className="space-y-4 relative z-10">
                                  <div className="flex justify-between items-center border-b border-teal-800 pb-2">
                                    <span className="text-sm text-teal-100">Traveler Satisfaction</span>
                                    <span className="font-bold">{msg.richData.metrics.satisfaction}</span>
                                  </div>
                                  <div className="flex justify-between items-center border-b border-teal-800 pb-2">
                                    <span className="text-sm text-teal-100">Budget Savings</span>
                                    <span className="font-bold text-green-400">{msg.richData.metrics.savings}</span>
                                  </div>
                                  <div className="flex justify-between items-center">
                                    <span className="text-sm text-teal-100">Global Rank</span>
                                    <span className="font-bold text-orange-400">{msg.richData.metrics.trending}</span>
                                  </div>
                                </div>
                              </motion.div>
                            )}

                            {msg.richData.insights && (
                              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.0 }} className="glass-panel p-6 rounded-3xl border-teal-100 shadow-lg bg-white/60">
                                <h4 className="font-bold uppercase tracking-widest text-xs text-slate-400 mb-4">AI Travel Insights</h4>
                                <div className="space-y-3">
                                  {msg.richData.insights.map((insight, idx) => (
                                    <div key={idx} className="flex gap-3 items-start p-3 rounded-2xl bg-white shadow-sm border border-slate-50 hover:border-teal-100 transition-colors">
                                      <div className="p-2 rounded-lg bg-teal-50 text-teal-500">
                                        <Sparkles size={16} />
                                      </div>
                                      <div>
                                        <h5 className="font-bold text-slate-800 text-sm">{insight.title}</h5>
                                        <p className="text-xs text-slate-500 mt-0.5">{insight.desc}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
            
            {/* Thinking State */}
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start"
              >
                <div className="glass-panel p-6 rounded-[2rem] rounded-tl-sm flex flex-col gap-4 shadow-xl border-teal-200 min-w-[300px]">
                  <div className="flex items-center gap-3">
                    <Loader2 className="animate-spin text-teal-600" size={20} />
                    <span className="font-bold text-slate-800">{thinkingState.phrase}</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-teal-400 to-teal-600"
                      initial={{ width: 0 }}
                      animate={{ width: `${thinkingState.progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </AnimatePresence>
        </div>

        {/* Bottom Input Area */}
        <div className="shrink-0 pt-2 relative z-20">
          
          {/* Suggestion Chips */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide w-full">
            {SUGGESTION_CHIPS.map((chip, i) => (
              <button 
                key={i}
                onClick={() => handleSend(chip)}
                className="whitespace-nowrap px-4 py-2 rounded-full glass-card border-teal-100 bg-white/80 hover:bg-teal-50 hover:border-teal-300 text-xs font-bold text-slate-600 hover:text-teal-700 transition-colors shadow-sm"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Field */}
          <div className="glass-card p-2.5 rounded-full flex items-center gap-2 border-teal-200 focus-within:border-teal-500 transition-colors shadow-2xl bg-white/95">
            <button className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-teal-600 transition-colors">
              <ImageIcon size={20} />
            </button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tell Roamly your travel dreams..." 
              className="flex-1 bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400 text-base px-2 font-medium"
            />
            <button className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-teal-600 transition-colors">
              <Mic size={20} />
            </button>
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isProcessing}
              className="w-12 h-12 rounded-full bg-[#1c1c1c] hover:bg-teal-700 flex items-center justify-center text-white disabled:opacity-50 hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <Send size={18} className="ml-1" />
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
}
