import React, { useState, useEffect } from 'react';
import { matchClass } from './services/geminiService';
import { MatchResult } from './types';
import { 
  Loader2, Send, MapPin, Info, AlertTriangle, 
  CheckCircle2, ArrowRight, User, Sparkles, 
  Instagram, Star, Trophy, Target, Zap, 
  CalendarCheck, ShieldCheck, PlayCircle, BadgeCheck, Heart, MessageCircle, Grid, MoreHorizontal, Quote, Clock, CalendarDays, Ticket
} from 'lucide-react';

const App: React.FC = () => {
  // --- STATE ---
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [location, setLocation] = useState('');

  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<MatchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Booking Form State
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  // UI State
  const [scrolled, setScrolled] = useState(false);

  const locations = ["Gainesville", "Euharlee", "Marietta", "Cumming"];
  
  const locationAddresses: Record<string, string> = {
    "Gainesville": "Allen Creek Soccer Complex",
    "Euharlee": "Joe Cowan Park",
    "Marietta": "Outdoor Complex",
    "Cumming": "Central Park"
  };

  // Handle Scroll Effect for Header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-scroll to results when result sets
  useEffect(() => {
    if (result) {
      const resultsElement = document.getElementById('results-area');
      if (resultsElement) {
        setTimeout(() => {
          resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [result]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!childAge || !location) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setBookingStatus('idle');

    // Scroll slightly to indicate activity
    const resultsElement = document.getElementById('results-area');
    if (resultsElement) resultsElement.scrollIntoView({ behavior: 'smooth', block: 'center' });

    const prompt = `My child's name is ${childName}. They are ${childAge} years old. We are looking for classes in ${location}.`;

    try {
      const data = await matchClass(prompt);
      setResult(data);
    } catch (err) {
      setError("Unable to connect to the scheduling system. Please check your internet.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result || !result.class_id) return;
    
    setBookingStatus('sending');
    
    // Simulating webhook call
    setTimeout(() => {
        setBookingStatus('sent');
    }, 1500);
  };

  // Nav Links Configuration
  const navLinks = [
    { name: 'Methodology', href: '#methodology' },
    { name: 'Classes', href: '#finder' }, // Points to the finder
    { name: 'Instagram', href: '#instagram' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 overflow-x-hidden font-sans">
      
      {/* --- HEADER --- */}
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo Area */}
          <div className="flex items-center space-x-3">
            <div className="relative w-10 h-10 overflow-hidden rounded-full border-2 border-yellow-400 bg-white p-1">
              <img 
                src="https://traccoveredbridge.com/wp-content/uploads/2024/03/Covered_Bridge_logo.png" 
                alt="Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className={`font-heading font-extrabold uppercase tracking-tighter leading-none ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Covered<br/>Bridge
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((item) => (
              <a 
                key={item.name} 
                href={item.href}
                className={`text-sm font-bold uppercase tracking-wide hover:text-yellow-400 transition-colors ${scrolled ? 'text-gray-800' : 'text-white/90'}`}
              >
                {item.name}
              </a>
            ))}
            <a 
              href="#finder"
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-full shadow-lg hover:shadow-red-500/50 transition-all transform hover:-translate-y-0.5"
            >
              Trial Class
            </a>
          </nav>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative pt-28 pb-24 lg:pt-36 lg:pb-32 overflow-hidden">
        {/* Background Layer: Video Loop */}
        <div className="absolute inset-0 z-0 bg-gray-900">
           <video 
             autoPlay 
             loop 
             muted 
             playsInline 
             className="w-full h-full object-cover opacity-60"
             poster="https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2940&auto=format&fit=crop"
           >
             <source src="https://traccoveredbridge.com/wp-content/uploads/2023/05/intro.mp4" type="video/mp4" />
           </video>
        </div>
        
        {/* Dark Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent z-0"></div>
        
        {/* Texture Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 z-0"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="text-left space-y-6">
            <div className="inline-flex items-center space-x-2 bg-red-600/90 border border-red-400/50 backdrop-blur-md px-4 py-1.5 rounded-full shadow-lg animate-pulse">
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="text-white text-xs font-black uppercase tracking-widest">Limited Spots Available</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-heading font-black text-white leading-[0.9] tracking-tight drop-shadow-2xl">
              BECOME <br/>
              PART OF THE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500">LEGACY</span>
            </h1>
            
            <p className="text-gray-200 text-lg max-w-md leading-relaxed border-l-4 border-yellow-400 pl-4 font-medium">
              Join the <strong>Covered Bridge</strong> family. Where elite training meets passion. Your journey to the pros starts here.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
               <div className="flex items-center space-x-1">
                 {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
                 <span className="text-white font-bold ml-2">4.9/5</span>
               </div>
               <span className="text-gray-400">|</span>
               <span className="text-gray-300">Risk-Free Evaluation</span>
            </div>
          </div>

          {/* --- THE FINDER (App Logic) --- */}
          <div id="finder" className="bg-white rounded-3xl shadow-2xl shadow-black/50 p-6 lg:p-8 transform transition-all hover:scale-[1.01] border-t-8 border-red-600 relative overflow-hidden">
             
             {/* Decorative Background Icon */}
             <Trophy className="absolute -top-6 -right-6 w-32 h-32 text-gray-50 opacity-50 rotate-12" />

             <div className="relative z-10">
               <h2 className="text-2xl font-heading font-bold text-gray-900 mb-1">Book Your Trial Class</h2>
               <p className="text-gray-500 text-sm mb-6">Find the perfect class and try it out.</p>

               <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Athlete Name</label>
                    <div className="relative group">
                      <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-300 group-focus-within:text-red-500 transition-colors" />
                      <input 
                        type="text" 
                        value={childName}
                        onChange={(e) => setChildName(e.target.value)}
                        placeholder="e.g. Michael"
                        className="w-full bg-gray-50 pl-10 pr-4 py-3 rounded-xl font-bold text-gray-900 border-2 border-transparent focus:bg-white focus:border-red-500 focus:ring-0 transition-all outline-none"
                      />
                    </div>
                  </div>

                  {/* Age */}
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Athlete Age</label>
                    <input 
                      type="number" 
                      value={childAge}
                      onChange={(e) => setChildAge(e.target.value)}
                      placeholder="Years"
                      min="2"
                      max="16"
                      className="w-full bg-gray-50 px-4 py-3 rounded-xl font-bold text-gray-900 border-2 border-transparent focus:bg-white focus:border-red-500 focus:ring-0 transition-all outline-none"
                    />
                  </div>

                  {/* Location Selector (Visual Tiles) */}
                  <div>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Select Center</label>
                    <div className="grid grid-cols-2 gap-2">
                      {locations.map((loc) => (
                        <button
                          type="button"
                          key={loc}
                          onClick={() => setLocation(loc)}
                          className={`py-3 px-2 rounded-lg text-sm font-bold border-2 transition-all duration-200 ${
                            location === loc 
                              ? 'border-red-600 bg-red-50 text-red-700 shadow-sm transform scale-[1.02]' 
                              : 'border-gray-100 bg-white text-gray-500 hover:border-gray-300'
                          }`}
                        >
                          {loc}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading || !childAge || !location}
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-heading font-black uppercase tracking-widest py-4 rounded-xl shadow-lg shadow-red-500/30 flex items-center justify-center space-x-2 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <span>Find My Class</span>}
                  </button>
               </form>
             </div>
          </div>
        </div>
      </section>

      {/* --- RESULTS AREA --- */}
      <div id="results-area" className="w-full bg-gray-50 scroll-mt-24">
        {error && (
            <div className="max-w-xl mx-auto mt-8 p-4 bg-red-100 text-red-800 rounded-lg flex items-center space-x-2">
              <AlertTriangle className="w-5 h-5" />
              <span>{error}</span>
            </div>
        )}

        {result && (
          <div className="max-w-5xl mx-auto px-4 -mt-10 relative z-20 mb-16 animate-in slide-in-from-bottom-8 duration-700">
            <div className={`rounded-2xl shadow-2xl overflow-hidden ${
              result.status === 'success' 
                ? 'bg-white ring-4 ring-yellow-400/50' 
                : 'bg-white border border-gray-200'
            }`}>
              
              {/* Header */}
              <div className={`p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                result.status === 'success' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'
              }`}>
                 <div className="flex items-center space-x-3">
                    {result.status === 'success' ? <Sparkles className="text-yellow-400" /> : <Info />}
                    <div>
                      <h3 className="font-heading font-bold text-xl uppercase tracking-wider">
                        {result.status === 'success' ? 'Perfect Class Found' : 'Status Update'}
                      </h3>
                      <p className="text-xs opacity-80 uppercase tracking-widest">
                        Evaluation for {childName || 'Athlete'}
                      </p>
                    </div>
                 </div>
                 {result.status === 'success' && (
                   <span className="bg-yellow-400 text-black text-xs font-black px-3 py-1 rounded uppercase">
                     Recommended
                   </span>
                 )}
              </div>

              {/* Body */}
              <div className="p-8">
                 <p className="text-lg text-gray-700 mb-8 font-medium leading-relaxed">
                   "{result.reply_message_en}"
                 </p>

                 {result.recommended_class_name && (
                   <div className="mb-10">
                      {/* HIGHLIGHTED CLASS CARD */}
                      <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-1 shadow-lg transform hover:scale-[1.01] transition-transform">
                          <div className="bg-white rounded-xl p-6 md:p-8">
                              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center justify-between">
                                  <div className="flex-1">
                                      <h4 className="text-3xl md:text-4xl font-heading font-black text-gray-900 mb-4 uppercase tracking-tight">
                                        {result.recommended_class_name}
                                      </h4>
                                      
                                      <div className="space-y-4">
                                          <div className="flex items-start gap-3">
                                              <div className="bg-red-50 p-2 rounded-lg">
                                                  <MapPin className="w-6 h-6 text-red-600" />
                                              </div>
                                              <div>
                                                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Location</div>
                                                  <div className="text-lg font-bold text-gray-800">
                                                      {result.identified_location}
                                                  </div>
                                                  <div className="text-sm text-gray-500">
                                                      {result.identified_location && locationAddresses[result.identified_location]}
                                                  </div>
                                              </div>
                                          </div>

                                          <div className="flex items-start gap-3">
                                              <div className="bg-red-50 p-2 rounded-lg">
                                                  <CalendarDays className="w-6 h-6 text-red-600" />
                                              </div>
                                              <div>
                                                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Schedule</div>
                                                  <div className="flex flex-wrap gap-2 mt-1">
                                                      {result.recommended_options.map((opt, i) => (
                                                          <span key={i} className="inline-flex items-center px-3 py-1 rounded-md bg-gray-100 border border-gray-200 text-gray-900 font-bold text-base">
                                                              {opt}
                                                          </span>
                                                      ))}
                                                  </div>
                                              </div>
                                          </div>
                                      </div>
                                  </div>

                                  <div className="w-full md:w-auto bg-gray-50 rounded-xl p-4 border border-gray-100 text-center min-w-[150px]">
                                      <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Age Group</div>
                                      <div className="text-4xl font-black text-gray-900">{result.identified_age} <span className="text-sm text-gray-400 font-medium">yrs</span></div>
                                  </div>
                              </div>
                          </div>
                      </div>
                   </div>
                 )}

                 {/* BOOKING FORM - TRIAL CLASS STYLE */}
                 {result.booking_action === 'show_form' && (
                    <div className="border-t border-gray-200 pt-8 mt-4">
                       {bookingStatus === 'sent' ? (
                          /* --- NEW CONFIRMATION DESIGN --- */
                         <div className="bg-white p-8 rounded-3xl text-center border-t-8 border-green-500 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
                            
                            <div className="mb-6 flex justify-center">
                                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
                                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                                </div>
                            </div>
                            
                            <h3 className="text-3xl font-heading font-black text-gray-900 mb-2">You're on the Roster!</h3>
                            <p className="text-gray-500 text-lg mb-8 max-w-lg mx-auto">
                               We've secured a spot for <strong>{childName}</strong>.
                            </p>

                            {/* Ticket / Class Details Card */}
                            <div className="bg-gray-50 rounded-xl border border-gray-200 p-6 max-w-md mx-auto mb-8 text-left relative">
                                <div className="absolute -left-3 top-1/2 w-6 h-6 bg-white rounded-full border-r border-gray-200 transform -translate-y-1/2"></div>
                                <div className="absolute -right-3 top-1/2 w-6 h-6 bg-white rounded-full border-l border-gray-200 transform -translate-y-1/2"></div>
                                
                                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200 border-dashed">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1"><Ticket className="w-3 h-3"/> Admission</span>
                                    <span className="text-xs font-bold text-green-600 uppercase tracking-wider bg-green-100 px-2 py-0.5 rounded">Confirmed</span>
                                </div>
                                
                                <div className="mb-4">
                                    <div className="font-heading font-black text-xl text-gray-900">{result.recommended_class_name}</div>
                                    <div className="text-sm font-medium text-gray-500 flex items-center gap-1 mt-1">
                                        <MapPin className="w-3 h-3" /> {result.identified_location}
                                    </div>
                                </div>
                                
                                <div className="pt-4 border-t border-gray-200 border-dashed">
                                     <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Suggested Times</div>
                                     <div className="flex flex-wrap gap-2">
                                        {result.recommended_options.map((opt, i) => (
                                             <span key={i} className="text-xs font-semibold bg-white border border-gray-200 text-gray-700 px-2 py-1 rounded">
                                                 {opt}
                                             </span>
                                        ))}
                                     </div>
                                </div>
                            </div>

                            <p className="text-gray-600 text-sm mb-6 max-w-md mx-auto">
                              A confirmation email has been sent to <strong>{bookingEmail}</strong> with arrival instructions and waiver.
                            </p>

                            <a 
                                href="https://www.instagram.com/coveredbridge_/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center space-x-2 bg-gray-900 text-white px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-black transition-all"
                            >
                              <Instagram className="w-5 h-5" />
                              <span>Follow on Instagram</span>
                            </a>
                         </div>
                       ) : (
                         <div className="bg-white rounded-3xl shadow-2xl border-t-8 border-yellow-400 p-8 relative overflow-hidden">
                            
                            {/* Decorative BG */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gray-50 rounded-full -mr-32 -mt-32 z-0"></div>

                            {/* "Trial" Badge */}
                            <div className="absolute top-4 right-4 z-20">
                               <div className="bg-black text-yellow-400 text-[10px] md:text-xs font-black px-3 py-1.5 md:px-4 md:py-2 rounded-full shadow-md uppercase tracking-widest border border-white transform rotate-2">
                                  Trial Session
                               </div>
                            </div>

                            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                                <div className="pt-6 md:pt-0"> 
                                  <h4 className="text-3xl font-heading font-black text-gray-900 mb-4 leading-tight">
                                    Book Your <span className="text-red-600">Trial Class</span>
                                  </h4>
                                  <p className="text-gray-500 text-base mb-8 leading-relaxed font-medium">
                                    Come experience the Covered Bridge methodology. Meet the coaches, see the facility, and watch your child thrive.
                                  </p>
                                  
                                  <div className="space-y-4">
                                    <div className="flex items-center space-x-3 text-sm font-bold text-gray-800">
                                      <div className="bg-yellow-100 p-2 rounded-full">
                                        <ShieldCheck className="w-5 h-5 text-yellow-600" />
                                      </div>
                                      <span>No Commitment Required</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-sm font-bold text-gray-800">
                                      <div className="bg-yellow-100 p-2 rounded-full">
                                        <CalendarCheck className="w-5 h-5 text-yellow-600" />
                                      </div>
                                      <span>Flexible Scheduling</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-sm font-bold text-gray-800">
                                      <div className="bg-yellow-100 p-2 rounded-full">
                                        <PlayCircle className="w-5 h-5 text-yellow-600" />
                                      </div>
                                      <span>Instant Confirmation</span>
                                    </div>
                                  </div>
                                </div>
                                
                                <form onSubmit={handleBookingSubmit} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-inner space-y-4">
                                  <div className="space-y-4">
                                    <div>
                                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Parent's Name</label>
                                      <input 
                                        required 
                                        type="text" 
                                        value={bookingName} 
                                        onChange={e=>setBookingName(e.target.value)} 
                                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        placeholder="Enter full name"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Email Address</label>
                                      <input 
                                        required 
                                        type="email" 
                                        value={bookingEmail} 
                                        onChange={e=>setBookingEmail(e.target.value)} 
                                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        placeholder="name@example.com"
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-1.5">Phone Number</label>
                                      <input 
                                        required 
                                        type="tel" 
                                        value={bookingPhone} 
                                        onChange={e=>setBookingPhone(e.target.value)} 
                                        className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-900 font-semibold focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                                        placeholder="(555) 555-5555"
                                      />
                                    </div>
                                  </div>
                                  
                                  <button 
                                    disabled={bookingStatus === 'sending'} 
                                    type="submit" 
                                    className="w-full bg-black hover:bg-gray-800 text-white font-heading font-black uppercase tracking-widest py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex justify-center items-center gap-2 mt-4 border-b-4 border-yellow-500"
                                  >
                                    {bookingStatus === 'sending' ? (
                                      <Loader2 className="animate-spin" />
                                    ) : (
                                      <>
                                        <span>Reserve Spot</span>
                                        <ArrowRight className="w-5 h-5" />
                                      </>
                                    )}
                                  </button>
                                  <p className="text-[10px] text-center text-gray-400 mt-2 font-medium">
                                    Secure SSL Encrypted Transaction
                                  </p>
                                </form>
                            </div>
                         </div>
                       )}
                    </div>
                 )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* --- METHODOLOGY SECTION --- */}
      <section id="methodology" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-heading font-black text-gray-900 mb-4">THE COVERED BRIDGE WAY</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-3 gap-8">
             {[
               { icon: Target, title: "Technical Mastery", desc: "Ball control, dribbling, and first touch precision exercises." },
               { icon: Zap, title: "Tactical IQ", desc: "Understanding space, movement, and game-time decision making." },
               { icon: Trophy, title: "Champion Mindset", desc: "Building resilience, discipline, and leadership on and off the pitch." }
             ].map((item, idx) => (
               <div key={idx} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-red-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm group-hover:bg-red-600 transition-colors">
                    <item.icon className="w-8 h-8 text-red-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- INSTAGRAM PROFILE CLONE SECTION --- */}
      <section id="instagram" className="py-20 bg-white">
         <div className="max-w-4xl mx-auto px-4">
            
            {/* Insta Header */}
            <div className="flex flex-col md:flex-row items-center md:items-start md:space-x-12 mb-12">
               {/* Profile Pic */}
               <div className="mb-6 md:mb-0 shrink-0">
                  <div className="w-24 h-24 md:w-40 md:h-40 rounded-full p-1 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600">
                     <div className="w-full h-full rounded-full border-2 border-white overflow-hidden bg-white">
                        <img 
                           src="https://traccoveredbridge.com/wp-content/uploads/2024/03/Covered_Bridge_logo.png" 
                           alt="Profile" 
                           className="w-full h-full object-contain"
                        />
                     </div>
                  </div>
               </div>

               {/* Profile Info */}
               <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                  <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-4 mb-5">
                     <h2 className="text-2xl font-light text-gray-800 flex items-center gap-1">
                        coveredbridge_ 
                        <BadgeCheck className="w-5 h-5 text-blue-500 fill-blue-50" />
                     </h2>
                     <div className="flex space-x-2">
                        <a href="https://www.instagram.com/coveredbridge_/" target="_blank" rel="noreferrer" className="bg-[#0095f6] hover:bg-[#1877f2] text-white px-5 py-1.5 rounded-lg text-sm font-semibold transition-colors">
                           Follow
                        </a>
                        <button className="bg-gray-100 hover:bg-gray-200 text-gray-900 px-4 py-1.5 rounded-lg text-sm font-semibold transition-colors">
                           Message
                        </button>
                        <button className="text-gray-800 p-1">
                           <MoreHorizontal className="w-6 h-6" />
                        </button>
                     </div>
                  </div>

                  <div className="flex space-x-8 mb-5 text-sm md:text-base">
                     <div className="text-gray-900"><span className="font-bold">575</span> posts</div>
                     <div className="text-gray-900"><span className="font-bold">7.9k</span> followers</div>
                     <div className="text-gray-900"><span className="font-bold">3,510</span> following</div>
                  </div>

                  <div className="text-sm text-gray-900 leading-snug">
                     <div className="font-bold mb-0.5">Covered Bridge Academy</div>
                     <div className="text-gray-600">Sports Club</div>
                     <div className="mt-1">📍EUHARLEE 📍CUMMING</div>
                     <div>📍MARIETTA 📍GAINESVILLE</div>
                     <div className="text-[#00376b] mt-1">@georgiasoccer @usyouthsoccer @nationalleaguesoccer @eliteacademyleague</div>
                     <div className="mt-1">🏴󠁧󠁢󠁥󠁮󠁧󠁿🇳🇱🇧🇷🇵🇹🇪🇸🇺🇸</div>
                     <div className="font-medium mt-1">GERMANY TRIP👇🏽</div>
                     <a href="#" className="text-[#00376b] font-semibold hover:underline">linktr.ee/coveredbridge</a>
                  </div>
               </div>
            </div>

            {/* Insta Tabs (Visual only) */}
            <div className="border-t border-gray-200 flex justify-center space-x-12 mb-4">
               <button className="flex items-center space-x-1 border-t border-black pt-3 text-xs font-bold uppercase tracking-widest text-black">
                  <Grid className="w-3 h-3" />
                  <span>Posts</span>
               </button>
               <button className="flex items-center space-x-1 pt-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                  <PlayCircle className="w-3 h-3" />
                  <span>Reels</span>
               </button>
               <button className="flex items-center space-x-1 pt-3 text-xs font-bold uppercase tracking-widest text-gray-400">
                  <User className="w-3 h-3" />
                  <span>Tagged</span>
               </button>
            </div>

            {/* Insta Grid */}
            <div className="grid grid-cols-3 gap-1 md:gap-4">
               {[
                  "https://instagram.fplu17-1.fna.fbcdn.net/v/t39.30808-6/470139274_18023143034628112_8411588369380175936_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=MzQzNjY3MTgyNDUzMTE3NDUyOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=Y2y8QqAOuiUQ7kNvwEIvdkZ&_nc_oc=Adm3JEhsCddUcenLnlcN5QwH5SMF_2pnBuokxQmSO3Uwmn9LYktjLiZ5HvVcAWFwM9e56GJGSdBYyOGCLiZ7FL-f&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fplu17-1.fna&_nc_gid=bSn158DAWNEz0Zp5AfPhXA&oh=00_Afl7nLY3BXdUi1Qq0Be4l9nLDN99A9UEo1X6Dztm1Qa2Vg&oe=6953BB8E",
                  "https://instagram.fplu17-1.fna.fbcdn.net/v/t51.82787-15/573052303_18064532045628112_9150505891174265693_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=110&ig_cache_key=Mzc4MjY3ODExOTMyNTc2MDI4MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5zZHIuQzMifQ%3D%3D&_nc_ohc=IxXG2ev11aMQ7kNvwENsZh8&_nc_oc=AdnLoTP2hvZ3cz7fTse4hsEGKkua09I-DYPFJX9hlnh4jfnOUckp7vbu4oc7vvQ5ZhEsoUo29gZl9Z2pYlk6uGE5&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fplu17-1.fna&_nc_gid=bSn158DAWNEz0Zp5AfPhXA&oh=00_AfkJ8LchuE_pRWeF_2NFr3cgnYs5xTdKCyHeSLQSNM9jdA&oe=6953CBC9",
                  "https://instagram.fplu33-1.fna.fbcdn.net/v/t51.82787-15/589779426_18064409312628112_9076469819062304362_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=Mzc4MTg1NjIyMzI1MjYwNjUzNQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwNzF4MTQyOC5zZHIuQzMifQ%3D%3D&_nc_ohc=X_8WC1i7uboQ7kNvwEsrc24&_nc_oc=Adk6p_W6dOpVbSDbN5hX6Sz_WgmRqPRxOZz5Otrbe8FcyRos2v-MS-qsWYKk0Yz5MLH3BohzGMuVCxe4Ra0tHDpi&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fplu33-1.fna&_nc_gid=BIHXW2bIgfMmvk48bC_zdw&oh=00_AfmVuSLjNsZWpbQicUU30V1C2GPQ4uZUU_TE8ZEvmvn47Q&oe=6953A928",
                  "https://instagram.fplu17-1.fna.fbcdn.net/v/t51.82787-15/588763516_18064290605628112_8152438824152978338_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=108&ig_cache_key=Mzc4MTA3ODgyNTQ1NjI3ODQ2Mw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjEwODB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=bXegTXCpj3oQ7kNvwEAHJ3n&_nc_oc=AdnZbmN87LYdSkK3ioG2krpviptwDjjkNonMPhUtaGhqi_04I_OZmYnFubgvBC-WKX9xe4kuwvFAPE34Z83KyWew&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fplu17-1.fna&_nc_gid=BIHXW2bIgfMmvk48bC_zdw&oh=00_AfmJ2iNgLy2rCghLvwCQOp-khaarE19TbTzm1DEFDictcw&oe=6953C691",
                  "https://instagram.fplu33-1.fna.fbcdn.net/v/t51.82787-15/583785935_18062233934628112_5173026243565691077_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=106&ig_cache_key=Mzc2NjQzNDgzNDAzOTAxNjk5Nw%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=hf3dst5hBwoQ7kNvwGmoHQ6&_nc_oc=AdnFVCU5mZJ4WorLXnXJc0Xu1n4SgH7gLfLjokbMhzf3FsurbwAvDM0x0pTdLt6nNW_rfE6otTK3d-IOqCdePyfw&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fplu33-1.fna&_nc_gid=4e6BOuhKkvgwg06DfUECFQ&oh=00_Afm0AbSnSpWmEi82qkTawKwKYYE1nACtKtBD-v70306DGw&oe=6953ABAE",
                  "https://instagram.fplu33-1.fna.fbcdn.net/v/t51.82787-15/581857338_18062057843628112_2385563859224798090_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=111&ig_cache_key=Mzc2NTEwODc0NjQxOTY2MzEwOQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=tQcQdBO3LykQ7kNvwG6aXSc&_nc_oc=AdkehkYM9YfZS2XmQ0okdmQ0e_qaj0q9U5nR6gfj-LJWERyBN1Zp1YPzSymQ0CZ6gA43z9FztAB5bc4sDHL6NvPQ&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fplu33-1.fna&_nc_gid=4e6BOuhKkvgwg06DfUECFQ&oh=00_AfllZgVO5VODWO3gHG0E-LWD3QL6y2nvsptJS_pXx5CYTw&oe=6953BF87"
               ].map((src, i) => (
                  <div key={i} className="aspect-square relative group bg-gray-100 overflow-hidden cursor-pointer">
                     <img src={src} alt="Post" className="w-full h-full object-cover" />
                     {/* Hover Overlay */}
                     <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-4 text-white font-bold">
                        <div className="flex items-center space-x-1">
                           <Heart className="w-5 h-5 fill-white" />
                           <span>{Math.floor(Math.random() * 500) + 100}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                           <MessageCircle className="w-5 h-5 fill-white" />
                           <span>{Math.floor(Math.random() * 50) + 5}</span>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* --- TESTIMONIALS (REDESIGNED) --- */}
      <section id="stories" className="py-24 bg-gray-900 text-white relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-red-600 rounded-full blur-[128px] opacity-10 -ml-24 -mt-24 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500 rounded-full blur-[128px] opacity-10 -mr-24 -mb-24 pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
             <div className="inline-flex items-center space-x-2 bg-white/10 border border-white/10 px-4 py-1.5 rounded-full mb-6">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-xs font-bold uppercase tracking-widest text-gray-200">5-Star Rated Academy</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 tracking-tight">
               PROVEN RESULTS
             </h2>
             <p className="text-gray-400 max-w-2xl mx-auto text-lg">
               Trusted by parents, respected by scouts. See why we are the fastest growing academy in Georgia.
             </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Sarah Jenkins", 
                role: "Parent (U8 Tiny Kickers)", 
                text: "The transformation in Liam's confidence is unreal. The coaches don't just teach soccer; they build character. Best decision we ever made."
              },
              { 
                name: "Michael Torres", 
                role: "Parent (U12 Academy)", 
                text: "We tried three other clubs before finding Covered Bridge. The methodology here is different—more intense, more professional, but still fun."
              },
              { 
                name: "Coach Dave", 
                role: "High School Scout", 
                text: "I always look at Covered Bridge players first when scouting. Their fundamentals are solid, and they understand the game tactically."
              }
            ].map((t, i) => (
              <div 
                key={i} 
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300 hover:bg-white/10 hover:border-red-500/30 hover:shadow-2xl hover:shadow-red-900/20"
              >
                 {/* Quote Icon */}
                 <div className="absolute -top-4 -right-4 bg-gradient-to-br from-red-600 to-yellow-500 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform rotate-12 group-hover:rotate-0 transition-transform">
                    <Quote className="w-5 h-5 text-white fill-white" />
                 </div>

                 <div className="flex items-center space-x-4 mb-6">
                    <div>
                      <div className="font-bold text-white text-base leading-none mb-1">{t.name}</div>
                      <div className="text-red-400 text-xs uppercase font-bold tracking-widest">{t.role}</div>
                    </div>
                 </div>
                 
                 <p className="text-gray-300 leading-relaxed relative z-10 italic">
                   "{t.text}"
                 </p>

                 {/* Bottom accent line */}
                 <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-red-500/50 transition-colors"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black text-white py-12 border-t border-gray-800">
         <div className="max-w-6xl mx-auto px-6 flex flex-col items-center text-center">
            
            <div className="flex items-center space-x-3 mb-8">
               <div className="w-12 h-12 rounded-full border-2 border-yellow-400 bg-white p-1 overflow-hidden">
                 <img src="https://traccoveredbridge.com/wp-content/uploads/2024/03/Covered_Bridge_logo.png" alt="Footer Logo" className="w-full h-full object-contain" />
               </div>
               <span className="font-heading font-black text-2xl uppercase tracking-tighter text-white">Covered Bridge</span>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">
               <a href="#" className="hover:text-yellow-400 transition-colors">Academy</a>
               <a href="#" className="hover:text-yellow-400 transition-colors">Camps</a>
               <a href="#" className="hover:text-yellow-400 transition-colors">Tournaments</a>
               <a href="#" className="hover:text-yellow-400 transition-colors">Contact</a>
            </div>
            
            <div className="w-full h-px bg-gray-800 mb-8"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-center w-full text-xs text-gray-600">
               <p>&copy; {new Date().getFullYear()} Covered Bridge Academy. All rights reserved.</p>
               <div className="flex space-x-6 mt-4 md:mt-0">
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
};

export default App;