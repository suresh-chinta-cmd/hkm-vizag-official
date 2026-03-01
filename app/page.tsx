"use client";

import React, { useState, useEffect } from 'react';
import { 
  Mail, Phone, Youtube, Instagram, Facebook, 
  ChevronDown, Moon, Heart, ChevronLeft, ChevronRight,
  Home as HomeIcon, Church, User, Sparkles, MoreHorizontal ,Clock, ArrowRight,CheckCircle2
} from 'lucide-react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  // Track which bottom nav item is active
  const [activeTab, setActiveTab] = useState('home');

  const slides = [
    { url: "https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?q=80&w=2070", title: "Sri Sri Radha Damodar", subtitle: "The Soul of Gupt Vrindavan Dham" },
    { url: "https://images.unsplash.com/photo-1545389336-cf090694435e?q=80&w=1964", title: "Mangala Aarti", subtitle: "Begin Your Day with Divine Vibrations" },
    { url: "https://images.unsplash.com/photo-1590059132213-f91590ef2079?q=80&w=2070", title: "Spiritual Wisdom", subtitle: "Bhagavad Gita Classes Every Sunday" },
    { url: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?q=80&w=2076", title: "Vibrant Festivals", subtitle: "Celebrating Janmashtami with Joy" },
    { url: "https://images.unsplash.com/photo-1621360841013-c7683c659ec6?q=80&w=2034", title: "Govinda's Prasadam", subtitle: "Pure Vegetarian Sanctified Food" },
    { url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=2070", title: "Temple Architecture", subtitle: "A Piece of Vrindavan in Vizag" },
    { url: "https://images.unsplash.com/photo-1463595369741-69634e97664c?q=80&w=2070", title: "Community Service", subtitle: "Food for Life Distribution Programs" },
    { url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=2070", title: "Youth Programs", subtitle: "Empowering the Next Generation" },
    { url: "https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?q=80&w=2070", title: "Evening Kirtan", subtitle: "Chant and Be Happy" },
    { url: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2070", title: "Meditation Garden", subtitle: "Peaceful Spaces for Reflection" },
    { url: "https://images.unsplash.com/photo-1578469645742-46cae010e5d3?q=80&w=2070", title: "Bhakti Yoga", subtitle: "Path of Unconditional Love" },
    { url: "https://images.unsplash.com/photo-1593011388371-3329243725b8?q=80&w=2070", title: "Flower Decoration", subtitle: "Serving the Lord with Beauty" },
    { url: "https://images.unsplash.com/photo-1471347065963-888f4b087099?q=80&w=2070", title: "Cultural Education", subtitle: "Traditional Arts and Value Education" },
    { url: "https://images.unsplash.com/photo-1617653202545-931490e8d7e7?q=80&w=2071", title: "Grand Temple Opening", subtitle: "Be a Part of History" },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-white text-gray-800 pb-20 md:pb-0">

      {/* HEADER SECTION */}
      <header className="fixed w-full z-50 top-0 bg-white shadow-sm font-sans">
        <div className="bg-[#F5F7FF] py-2 px-4 md:px-6 flex justify-between items-center text-[12px] md:text-[13px] border-b border-blue-50">
          <div className="flex items-center gap-4 md:gap-6 text-[#1E40AF] font-medium">
            <Mail size={16} className="cursor-pointer" />
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>+91-74163 28303</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 md:gap-6">
            <div className="hidden md:flex items-center gap-2 bg-white px-4 py-1 rounded-full shadow-sm border border-blue-100">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              <span className="text-[11px] font-bold text-blue-900 uppercase">Darshan Open 4:30 - 13:00</span>
            </div>
            <div className="flex gap-3 md:gap-4 text-[#1E40AF]">
              <Youtube size={16} className="cursor-pointer" />
              <Instagram size={16} className="cursor-pointer" />
              <span className="font-bold text-[14px] md:text-[16px] cursor-pointer">𝕏</span>
              <Facebook size={16} className="cursor-pointer" />
            </div>
          </div>
        </div>

        <nav className="max-w-[1440px] mx-auto flex justify-between items-center px-4 md:px-6 py-2 md:py-3">
        <div className="flex items-center h-12 md:h-16 w-auto overflow-hidden">
  <img 
    src="https://www.harekrishnavizag.org/assets/img/logo_harekrishnavizag.jpg" 
    className="h-full w-auto object-contain transition-transform duration-700 hover:scale-105" 
    alt="Hare Krishna Movement Visakhapatnam" 
  />
</div>

          <div className="hidden lg:flex items-center gap-8 text-[15px] font-bold text-[#1E3A8A]">
            <a href="/" className="text-blue-600 border-b-2 border-blue-600">Home</a>
            {["About Us", "Mandir", "Prabhupada", "Activities"].map((item) => (
              <div key={item} className="flex items-center gap-1 cursor-pointer hover:text-blue-600 transition">
                {item} <ChevronDown size={14}/>
              </div>
            ))}
            <a href="/festivals" className="hover:text-blue-600 transition">Festivals</a>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <button className="p-2 md:p-2.5 bg-blue-50 text-blue-800 rounded-lg md:rounded-xl">
              <Moon size={18} fill="currentColor" />
            </button>
            <button className="flex items-center gap-2 bg-[#6366F1] hover:bg-[#4F46E5] text-white px-4 md:px-6 py-2 md:py-2.5 rounded-lg md:rounded-xl font-bold transition shadow-md text-sm md:text-base">
              <Heart size={16} fill="white" />
              Donate Now
            </button>
          </div>
        </nav>
      </header>

      {/* BANNER SECTION */}
      <section className="relative h-[60vh] md:h-[85vh] mt-[90px] md:mt-[120px] overflow-hidden group">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <img 
              src={slide.url} 
              alt={slide.title} 
              className={`w-full h-full object-cover brightness-75 transition-transform duration-[10000ms] ${
                index === currentSlide ? 'scale-110' : 'scale-100'
              }`}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6 bg-black/20">
              <h2 className="text-3xl md:text-7xl font-bold mb-2 md:mb-4 drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="text-sm md:text-2xl italic font-light">
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}

        <button onClick={prevSlide} className="hidden md:block absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 p-4 rounded-full text-white backdrop-blur-md">
          <ChevronLeft size={32} />
        </button>
        <button onClick={nextSlide} className="hidden md:block absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 p-4 rounded-full text-white backdrop-blur-md">
          <ChevronRight size={32} />
        </button>

        <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, i) => (
            <button 
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`h-1 rounded-full transition-all ${
                i === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

     

      {/* --- SECTION 2: WELCOME & COUNTDOWN --- */}
      <section className="relative py-20 px-6 overflow-hidden bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-7xl mx-auto">
          
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-20">
            {/* LEFT: IMAGE WITH LAYERED GRADIENT SHAPES */}
            <div className="relative w-full lg:w-1/2 flex justify-center">
              <div className="absolute top-0 w-72 h-72 bg-purple-300/30 rounded-full blur-3xl animate-pulse"></div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-[40%_60%_70%_30%] blur-xl group-hover:scale-110 transition-transform duration-700"></div>
                <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] overflow-hidden rounded-[30%_70%_70%_30%/30%_30%_70%_70%] border-4 border-white shadow-2xl">
                  <img 
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNp8uq_7HdfBvyORMsEX9m0-DsvotEezzIBQ&s" 
  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" 
  alt="Sri Sri Radha Damodar Hare Krishna Vizag" 
/>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all cursor-pointer">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl">
                       <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-[#6366F1] border-b-[10px] border-b-transparent ml-1"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: TEXT CONTENT */}
            <div className="w-full lg:w-1/2 text-left space-y-6">
              <span className="text-[#6366F1] font-bold tracking-widest uppercase text-sm">Hidden Treasure of Visakhapatnam</span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E3A8A] leading-tight">
                About <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Hare krishna Vizag</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                A spiritual and cultural initiative of <strong>Hare Krishna Movement Vizag</strong>, dedicated to uplifting society through the timeless teachings of the Bhagavad Gita.
              </p>
              <div className="p-6 bg-white/50 backdrop-blur-md border-l-4 border-purple-500 rounded-r-xl shadow-sm italic text-gray-700">
                "Simple Living, High Thinking" 
                <span className="block mt-2 font-bold not-italic text-sm">— Srila Prabhupada</span>
              </div>
            </div>
          </div>

          {/* COUNTDOWN BANNER */}
          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl blur opacity-75"></div>
             <div className="relative bg-white/70 backdrop-blur-xl border border-white p-6 md:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                  <h3 className="text-xl md:text-3xl font-extrabold text-[#1E3A8A]">Grand Opening</h3>
                  <p className="text-[#6366F1] font-medium">Coming Soon to Sagar Nagar, Vizag</p>
                </div>
                
                <div className="flex gap-4 md:gap-8 items-center text-[#1E3A8A]">
                  {[
                    { label: 'Days', val: '145' },
                    { label: 'Hours', val: '12' },
                    { label: 'Mins', val: '30' },
                    { label: 'Secs', val: '15' }
                  ].map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <span className="text-2xl md:text-4xl font-black">{item.val}</span>
                      <span className="text-[10px] md:text-xs uppercase tracking-widest font-bold text-gray-400">{item.label}</span>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Add this to your style tags at the bottom */}
      <style jsx>{`
        @keyframes morph {
          0%, 100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 40%; }
          50% { border-radius: 60% 40% 30% 70% / 50% 60% 40% 60%; }
        }
        .animate-morph-slow {
          animation: morph 12s ease-in-out infinite;
        }
      `}</style>

      

      {/* MOBILE BOTTOM NAVIGATION BAR WITH REDIRECT LINKS */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#F0F2FF] border-t border-blue-100 px-2 py-2 flex justify-around items-center z-[100] shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        
        {/* Home Link */}
        <a 
          href="/" 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-[#6366F1]' : 'text-gray-500 hover:text-[#6366F1]'}`}
        >
          <HomeIcon size={22} />
          <span className="text-[10px] font-bold">Home</span>
        </a>

        {/* Mandir Link */}
        <a 
          href="/mandir" 
          onClick={() => setActiveTab('mandir')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'mandir' ? 'text-[#6366F1]' : 'text-gray-500 hover:text-[#6366F1]'}`}
        >
          <Church size={22} />
          <span className="text-[10px] font-medium">Mandir</span>
        </a>

        {/* Prabhupada Link */}
        <a 
          href="/prabhupada" 
          onClick={() => setActiveTab('prabhupada')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'prabhupada' ? 'text-[#6366F1]' : 'text-gray-500 hover:text-[#6366F1]'}`}
        >
          <User size={22} />
          <span className="text-[10px] font-medium">Prabhupada</span>
        </a>

        {/* Activities Link */}
        <a 
          href="/activities" 
          onClick={() => setActiveTab('activities')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'activities' ? 'text-[#6366F1]' : 'text-gray-500 hover:text-[#6366F1]'}`}
        >
          <Sparkles size={22} />
          <span className="text-[10px] font-medium">Activities</span>
        </a>

        {/* More Link */}
        <a 
          href="/more" 
          onClick={() => setActiveTab('more')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'more' ? 'text-[#6366F1]' : 'text-gray-500 hover:text-[#6366F1]'}`}
        >
          <MoreHorizontal size={22} />
          <span className="text-[10px] font-medium">More</span>
        </a>

      </nav>
      {/* --- EXPLORE TEMPLE GRID SECTION --- */}
      <section className="py-20 px-6 bg-[#F8FAFF]">
        <div className="max-w-7xl mx-auto">
          {/* Header Area */}
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-[#1E3A8A]">Explore Temple</h2>
              <p className="text-gray-500 max-w-2xl">
                Become acquainted with the various services of the <span className="font-semibold text-blue-700">Hare Krishna Mandir</span>, 
                immerse yourself in the transcendental environment, and feel invigorated.
              </p>
            </div>
            <button className="hidden md:block px-6 py-2 border-2 border-blue-100 text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all">
              View All
            </button>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
            
            {/* 1. Gau Shala (Tall) */}
            <a href="/gaushala" className="md:row-span-2 group relative overflow-hidden rounded-3xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1545468843-1563e48398e0?q=80&w=1000" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Gau Shala" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <div className="w-10 h-10 mb-2 opacity-90 group-hover:scale-110 transition-transform">🐄</div>
                <h3 className="text-2xl font-bold">Gau <br/> Shala</h3>
              </div>
            </a>

            {/* 2. Annakoot Restaurant (Wide) */}
            <a href="/restaurant" className="md:col-span-2 group relative overflow-hidden rounded-3xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Restaurant" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-bold">Annakoot Restaurant</h3>
              </div>
            </a>

            {/* 3. Harinaam Mandap (Very Tall) */}
            <a href="/mandap" className="md:row-span-3 group relative overflow-hidden rounded-3xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1545389336-cf090694435e?q=80&w=1000" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Mandap" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-800/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-10 left-6 text-white">
                <h3 className="text-xl font-bold">Harinaam Mandap</h3>
              </div>
            </a>

            {/* 4. Guest House */}
            <a href="/guesthouse" className="group relative overflow-hidden rounded-3xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Guest House" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold">Guest House</h3>
              </div>
            </a>

            {/* 5. Vrindavan Garden */}
            <a href="/garden" className="group relative overflow-hidden rounded-3xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?q=80&w=1000" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Garden" />
              <div className="absolute bottom-4 left-4 text-white">
                <h3 className="font-bold">Hare  Garden</h3>
              </div>
            </a>

            {/* 6. Gupt Vrindavan (Main Center Image) */}
            <a href="/temple" className="md:col-span-2 group relative overflow-hidden rounded-3xl cursor-pointer">
              <img src="https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e?q=80&w=2000" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Gupt Vrindavan" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-center">
                <h3 className="text-3xl font-black tracking-tight">Hare krishna</h3>
              </div>
            </a>

          </div>
        </div>
      </section>


      {/* --- PREMIUM DONATION SECTION (SQUARE FEET SEVA) --- */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] shadow-2xl">
            {/* Background Image/Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#D946EF] opacity-90 transition-transform duration-700 group-hover:scale-105"></div>
            
            {/* Decorative Patterns */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
              {/* LEFT: CONTENT */}
              <div className="w-full lg:w-3/5 text-white space-y-6">
                <div className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-sm font-bold tracking-widest uppercase">
                  Fundraising Initiative
                </div>
                <h2 className="text-4xl md:text-6xl font-black leading-tight">
                  Square Feet Seva
                </h2>
                <p className="text-lg md:text-xl text-blue-50 leading-relaxed max-w-xl">
                  Contribute to the construction of <span className="font-bold">Vizag's largest temple</span>. Donate now and receive special Mahaprasadam delivered to your doorstep.
                </p>
                
                {/* Benefits Icons */}
                <div className="flex flex-wrap gap-8 pt-4">
                  {[
                    { label: '80G Tax Benefit', icon: '📜' },
                    { label: 'Special Puja', icon: '🙏' },
                    { label: 'Prasadam', icon: '🍱' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-sm font-semibold opacity-90">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: PROGRESS CIRCLE CARD */}
              <div className="w-full lg:w-1/3">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[2rem] text-center text-white shadow-inner">
                  <p className="text-sm font-bold uppercase tracking-widest opacity-80 mb-4">Goal Achieved</p>
                  
                  {/* Circular Progress Visual */}
                  <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="96" cy="96" r="88" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="transparent" />
                      <circle 
                        cx="96" cy="96" r="88" 
                        stroke="white" 
                        strokeWidth="12" 
                        fill="transparent" 
                        strokeDasharray="553" 
                        strokeDashoffset="490" /* Adjust this to change % visual */
                        strokeLinecap="round"
                        className="transition-all duration-1000"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-black">39,529</span>
                      <span className="text-xs opacity-70 uppercase">Sq. Ft. Sold</span>
                      <span className="text-2xl font-bold mt-1 text-yellow-300">11%</span>
                    </div>
                  </div>

                  {/* Redirect Button */}
                  <a 
                    href="/donate" 
                    className="mt-8 inline-block w-full py-4 bg-white text-[#6366F1] font-black rounded-2xl hover:bg-blue-50 hover:scale-105 active:scale-95 transition-all shadow-xl"
                  >
                    Donate Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* --- SPIRITUAL MEDIA SHOWCASE --- */}
      <section className="py-24 px-6 bg-[#0B0F1A] text-white">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* Section Heading */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              Experience the Divinity
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A glimpse into the spiritual grandeur of Hare Krishna Movement Visakhapatnam and the upcoming VAIKUNTHAM cultural complex.
            </p>
          </div>

          {/* YouTube Video Wrapper */}
          <div className="relative group max-w-5xl mx-auto">
            {/* Outer Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-yellow-500 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            
            <div className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl bg-black">
              <iframe 
                className="w-full h-full"
                src="https://www.youtube.com/embed/LSidcoTTt4Y?rel=0&modestbranding=1" 
                title="Hare Krishna Vaikuntham Walkthrough"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            
            {/* Video Label */}
            <div className="mt-6 flex items-center justify-between px-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                  <span className="text-yellow-500">🎬</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg">Temple Walkthrough</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-widest">Official VAIKUNTHAM Project Preview</p>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Photo Scroll (The Gallery) */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <span className="text-yellow-500">📸</span> Captured Moments
              </h3>
              <div className="flex gap-2">
                <button className="p-2 border border-white/10 rounded-full hover:bg-white/5 transition">←</button>
                <button className="p-2 border border-white/10 rounded-full hover:bg-white/5 transition">→</button>
              </div>
            </div>

            {/* Horizontal Scrolling Gallery */}
            <div className="flex overflow-x-auto gap-6 pb-8 snap-x no-scrollbar">
              {[
                { title: "Sri Sri Radha Damodar", img: "https://iskconvizag.com/wp-content/uploads/2023/altar-main.jpg" },
                { title: "Temple Domes at Sunset", img: "https://iskconvizag.com/wp-content/uploads/2023/sunset-view.jpg" },
                { title: "The Grand Entrance", img: "https://iskconvizag.com/wp-content/uploads/2023/entrance.jpg" },
                { title: "Community Kirtan", img: "https://iskconvizag.com/wp-content/uploads/2023/kirtan.jpg" },
                { title: "Vedic Garden", img: "https://iskconvizag.com/wp-content/uploads/2023/garden.jpg" }
              ].map((item, idx) => (
                <div key={idx} className="min-w-[300px] md:min-w-[400px] snap-center group cursor-pointer">
                  <div className="relative h-64 rounded-[2rem] overflow-hidden border border-white/5">
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-all duration-500"></div>
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute bottom-6 left-6">
                      <p className="text-xs font-bold uppercase tracking-tighter text-yellow-500 mb-1">Gallery</p>
                      <h5 className="text-xl font-bold">{item.title}</h5>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- LATEST BLOGS & DIVINE IMAGE SECTION --- */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="space-y-2">
              <h2 className="text-4xl md:text-5xl font-black text-[#1E3A8A]">Latest News & Updates</h2>
              <div className="w-20 h-1.5 bg-orange-500 rounded-full"></div>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-blue-50 text-blue-700 font-bold rounded-2xl hover:bg-blue-100 transition-all group">
              View All Blogs <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT: THE HARE KRISHNA IMAGE (Large 7-column span) */}
            <div className="lg:col-span-7 group relative">
              <div className="relative h-[550px] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
                {/* The Primary Hare Krishna Image */}
                {/* Replace the <img> tag in your Left Column with this */}
<img 
  src="https://vizagtourism.org.in/images/places-to-visit/header/iskcon-temple-vizag-tourism-entry-fee-timings-holidays-reviews-header.jpg" 
  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105" 
  alt="Sri Sri Radha Damodar Hare Krishna Vizag" 
/>
                
                {/* Gradient Overlay for a Premium Look */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Divine Badge */}
                <div className="absolute top-8 left-8 px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/30 rounded-full text-xs font-black uppercase tracking-[0.2em] text-white">
                  Divine Darshan
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-10 left-10 text-white">
                  <h3 className="text-4xl font-black italic tracking-tight">Sri Sri Radha Damodar</h3>
                  <p className="text-blue-100 font-medium mt-1">Presiding Deities of Hare Krishna Movement, Vizag</p>
                </div>
              </div>
            </div>

            {/* RIGHT: MINI BLOG LIST (5-column span) */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <h3 className="text-xl font-bold text-gray-400 uppercase tracking-widest pl-4">Recent Stories</h3>
              {[
                {
                  title: "Apara Ekadashi: The Fast that Removes Unlimited Sins",
                  author: "Abhay Gupta",
                  date: "Feb 25, 2026",
                  img: "https://iskconvizag.com/wp-content/uploads/2023/apara.jpg"
                },
                {
                  title: "Sita Navami: Celebrating the Appearance of Mother Sita",
                  author: "Rahul Kalwani",
                  date: "Feb 24, 2026",
                  img: "https://iskconvizag.com/wp-content/uploads/2023/sita.jpg"
                },
                {
                  title: "Chaitra Navratri 2026: Muhurat and Puja Vidhi",
                  author: "Rahul Parashar",
                  date: "Feb 21, 2026",
                  img: "https://vizagtourism.org.in/iskcon-temple-vizag"
                }
              ].map((blog, i) => (
                <div key={i} className="group flex gap-5 p-4 rounded-[2.5rem] hover:bg-blue-50/50 transition-all duration-300 cursor-pointer border border-transparent hover:border-blue-100">
                  <div className="w-24 h-24 flex-shrink-0 rounded-[1.5rem] overflow-hidden shadow-md">
                    <img src={blog.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={blog.title} />
                  </div>
                  <div className="flex flex-col justify-center space-y-1">
                    <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest">{blog.date}</span>
                    <h4 className="font-bold text-[#1E3A8A] leading-tight group-hover:text-blue-700 transition-colors line-clamp-2">
                      {blog.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-medium">By {blog.author}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <footer className="relative bg-white pt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Professional Logo & Address */}
          <div className="space-y-6">
            <div className="h-16 w-auto flex items-center">
              <img 
                src="https://www.harekrishnavizag.org/assets/img/logo_harekrishnavizag.jpg" 
                className="h-full w-auto object-contain" 
                alt="Hare Krishna Movement" 
              />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Hare Krishna Marg, Jagatpura,<br />
              Jaipur, Rajasthan - 302017
            </p>
            <div className="flex gap-3">
              {[Youtube, Instagram, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-[#6366F1] hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Timings */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-[#1E3A8A] flex items-center gap-2">
              <Clock size={18} className="text-orange-500" /> Temple Timing
            </h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex justify-between border-b border-gray-50 pb-1">
                <span>Mangala Aarti</span> <span className="font-semibold text-indigo-600">4:30 AM</span>
              </li>
              <li className="flex justify-between border-b border-gray-50 pb-1">
                <span>Shringar Aarti</span> <span className="font-semibold text-indigo-600">7:30 AM</span>
              </li>
              <li className="flex justify-between border-b border-gray-50 pb-1">
                <span>Rajbhog Aarti</span> <span className="font-semibold text-indigo-600">12:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-gray-50 pb-1">
                <span>Sandhya Aarti</span> <span className="font-semibold text-indigo-600">7:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-[#1E3A8A]">Quick Links</h4>
            <ul className="space-y-2">
              {['Education', 'Food Distribution', 'Cow Protection', 'Web Stories', 'Blogs'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-500 hover:text-[#6366F1] flex items-center gap-1 group">
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-all" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Cards */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold text-[#1E3A8A]">Get In Touch</h4>
            <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg text-blue-600 shadow-sm">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase text-gray-400 font-bold">Call Us</p>
                  <p className="text-sm font-bold text-[#1E3A8A]">+91 74163 28303</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-lg text-purple-600 shadow-sm">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-[10px] uppercase text-gray-400 font-bold">Email Us</p>
                  <p className="text-sm font-bold text-[#1E3A8A]">harekrishna@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-gray-100 py-8 flex flex-col md:row justify-between items-center text-xs text-gray-400">
          <p>© 2026 Hare Krishna Movement. All Rights Reserved.</p>
        </div>
      </div>

      {/* --- BOTTOM IMAGE: TEMPLE ILLUSTRATION --- */}
      <div className="relative w-full mt-[-50px] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white"></div>
        <img 
          src="https://iskconvizag.com/wp-content/uploads/2023/temple-illustration-footer.png" 
          alt="Temple" 
          className="w-full h-auto opacity-80"
        />
      </div>
    </footer>

    </main>
  );
}
