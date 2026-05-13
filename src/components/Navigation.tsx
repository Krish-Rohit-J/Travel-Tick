import { Link, useLocation } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import { useState, useEffect } from "react";

// Roamly Custom Globe Logo
const RoamlyLogo = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={`w-8 h-8 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {/* Outer circle */}
    <circle cx="50" cy="50" r="45" />
    
    {/* Longitude / Latitude lines (simplified) */}
    <ellipse cx="50" cy="50" rx="20" ry="45" />
    <path d="M5 50h90" strokeDasharray="2 4" />
    
    {/* Abstract landmass outlines (minimalist) */}
    <path d="M30 20c-5 10 5 20 0 30-5 10 5 15 10 25" strokeWidth="1" />
    <path d="M60 15c5 5-5 15 5 25 10-5 15 10 5 25" strokeWidth="1" />
    
    {/* The connected route */}
    <path d="M35 60 C 45 40, 55 35, 65 30" stroke="#0d9488" strokeWidth="2" />
    
    {/* Teal accent points */}
    <circle cx="35" cy="60" r="3" fill="#0d9488" stroke="none" />
    <circle cx="65" cy="30" r="3" fill="#0d9488" stroke="none" />
    
    {/* Subtle orbital dots */}
    <circle cx="50" cy="5" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="5" cy="50" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="95" cy="50" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="50" cy="95" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Destinations", path: "/recommendations" },
    { name: "Experiences", path: "/recommendations" },
    { name: "Itineraries", path: "/recommendations" },
    { name: "Marketplace", path: "/marketplace" },
    { name: "Roamly Engine", path: "/onboarding" },
    { name: "Agency Portal", path: "/admin" },
  ];

  // If on landing page and not scrolled, use white text for the image overlay.
  const isLanding = location.pathname === '/';
  const useLightText = isLanding && !isScrolled;
  const textColor = useLightText ? "text-white" : "text-[#1c1c1c]";
  const textMuted = useLightText ? "text-white/80" : "text-[#4a4a4a]";

  return (
    <nav className={`fixed top-0 w-full z-[1000] transition-all duration-500 ${isScrolled ? "py-4 glass-panel" : "py-6 bg-transparent"}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* Roamly Wordmark & Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className={`transition-transform duration-500 group-hover:rotate-12 ${textColor}`}>
            <RoamlyLogo />
          </div>
          <span className={`font-display font-medium text-3xl tracking-tight transition-all ${textColor}`}>
            Roamly
          </span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-all ${location.pathname === link.path ? textColor : textMuted} hover:text-teal-600`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Link to="/chat" className={`px-5 py-2 rounded-full border transition-all text-sm font-medium flex items-center gap-2 ${useLightText ? 'border-white/30 text-white hover:bg-white/10' : 'border-slate-200 text-[#1c1c1c] hover:border-teal-600/30'}`}>
            <div className="w-2 h-2 rounded-full bg-teal-600 animate-pulse" />
            Roamly Assistant
          </Link>
          <Link to="/profile" className={`w-10 h-10 rounded-full flex items-center justify-center hover:scale-105 transition-transform ${useLightText ? 'bg-white/10 backdrop-blur-md' : 'bg-[#faf9f6] border border-slate-200'}`}>
            <User size={18} className={textColor} />
          </Link>
        </div>

        <button className={`lg:hidden ${textColor}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full glass-panel border-t border-slate-200 py-4 px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="text-[#4a4a4a] hover:text-teal-600 py-2 font-medium"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/chat" className="text-teal-600 font-bold py-2 flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-teal-600 animate-pulse" />
             Roamly Assistant
          </Link>
          <Link to="/profile" className="text-[#4a4a4a] py-2">Profile</Link>
        </div>
      )}
    </nav>
  );
}
