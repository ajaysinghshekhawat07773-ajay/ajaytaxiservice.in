// components/Locations.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, MessageSquare } from "lucide-react";

const locationsData = [
  {
    id: "delhi",
    name: "Delhi",
    tagline: "The Historic Capital",
    description: "Experience the heart of India. From historical monuments like the Red Fort and India Gate to bustling local markets and famous street foods.",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80",
    category: "Metro"
  },
  {
    id: "manali",
    name: "Manali",
    tagline: "The Adventure Valley",
    description: "Snow-covered ridges, pleasant pine trails, and thrilling sports in the spectacular Solang Valley of Himachal Pradesh.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=600&q=80",
    category: "Hills"
  },
  {
    id: "kashmir",
    name: "Kashmir",
    tagline: "Paradise on Earth",
    description: "Breathtaking snow-layered ridges, pristine shikaras drifting on Dal Lake, and magnificent alpine meadows of Srinagar and Gulmarg.",
    image: "https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?auto=format&fit=crop&w=600&q=80",
    category: "Hills"
  },
  {
    id: "jaipur",
    name: "Jaipur",
    tagline: "The Royal Pink City",
    description: "Rajasthan's crowning jewel. Spectacular ancient palaces, the iconic Hawa Mahal, Amber Fort, and rich cultural heritage reflecting royal history.",
    image: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=600&q=80",
    category: "Heritage"
  },
  {
    id: "udaipur",
    name: "Udaipur",
    tagline: "The Romantic City of Lakes",
    description: "Dotted with elegant heritage palaces and beautiful shimmering waters like Lake Pichola. Perfect for couple getaways.",
    image: "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?auto=format&fit=crop&w=600&q=80",
    category: "Heritage"
  },
  {
    id: "agra",
    name: "Agra",
    tagline: "The City of Taj Mahal",
    description: "Home of the majestic Taj Mahal, the iconic monument of eternal love, along with magnificent red sandstone Mughal Agra Fort.",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80",
    category: "Heritage"
  },
  {
    id: "shimla",
    name: "Shimla",
    tagline: "The Queen of Hills",
    description: "A cool hill retreat sporting Colonial-era structures, the Mall Road, scenic ridges, and peaceful Himalayan panoramas.",
    image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=600&q=80",
    category: "Hills"
  },
  {
    id: "leh-ladakh",
    name: "Leh Ladakh",
    tagline: "The Land of High Passes",
    description: "An awe-inspiring high-altitude cold desert displaying deep blue salt-water lakes, unique monasteries, and towering peaks.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=600&q=80",
    category: "Hills"
  },
  {
    id: "goa",
    name: "Goa",
    tagline: "The Coastal Party Escape",
    description: "Sunny sandy shores, legendary beach shacks, historic churches, vibrant water sports, and laidback tropical lifestyles.",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
    category: "Coastal"
  },
  {
    id: "rishikesh",
    name: "Rishikesh",
    tagline: "The Yoga & Spiritual Capital",
    description: "The sacred gateway to the Himalayas. Offering legendary white-water river rafting alongside traditional yoga retreats and ashrams.",
    image: "https://images.unsplash.com/photo-1598135753163-6167c1a1ad65?auto=format&fit=crop&w=600&q=80",
    category: "Spiritual"
  },
  {
    id: "varanasi",
    name: "Varanasi",
    tagline: "The Ancient Sacred Ghats",
    description: "One of the world's oldest inhabited spiritual towns. Experience spiritual river bathing ghats and mesmerizing evening Ganga Aarti.",
    image: "https://images.unsplash.com/photo-1561361531-997c5e23d534?auto=format&fit=crop&w=600&q=80",
    category: "Spiritual"
  },
  {
    id: "mumbai",
    name: "Mumbai",
    tagline: "The City of Dreams",
    description: "India's financial powerhouse. Explore historic sites like the Gateway of India, beautiful Marine Drive sunset vistas, and local nightlife.",
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=600&q=80",
    category: "Metro"
  }
];

const categories = ["All", "Heritage", "Hills", "Spiritual", "Coastal", "Metro"];

const Locations = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [imageErrors, setImageErrors] = useState({});
  const phoneNumber = "+917878329410";

  const filteredLocations = selectedCategory === "All"
    ? locationsData
    : locationsData.filter(loc => loc.category === selectedCategory);

  const getWhatsAppUrl = (name) => {
    const text = encodeURIComponent(`Hi Ajay Taxi Service, I want to book a taxi tour package for ${name}. Please share packages and driver availability.`);
    return `https://wa.me/917878329410?text=${text}`;
  };

  return (
    <section
      id="locations"
      className="py-24 px-6 md:px-12 bg-white scroll-mt-14 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="text-xs uppercase tracking-[0.25em] font-extrabold text-slate-400">
            OUR LOCATIONS
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Explore Top Locations with Ajay Taxi
          </h2>
          <div className="w-16 h-1.5 bg-taxi-yellow mx-auto rounded-full"></div>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Planning your next wanderlust trip? Ajay Taxi Service is proud to provide reliable 24/7 outstation tour and package cabs to India's most loved tourist gems.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-slate-950 text-taxi-yellow shadow-md"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Locations Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredLocations.map((loc) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={loc.id}
                className="group relative bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-[400px]"
              >
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                  {!imageErrors[loc.id] ? (
                    <img
                      src={loc.image}
                      alt={loc.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() => {
                        setImageErrors(prev => ({ ...prev, [loc.id]: true }));
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(245,158,11,0.08)_0%,_transparent_70%)]"></div>
                      <MapPin className="w-10 h-10 text-taxi-yellow/60" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Category Pill */}
                  <span className="absolute top-3 left-3 bg-white/95 text-slate-900 border border-slate-200/40 text-[10px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider">
                    {loc.category}
                  </span>
                  
                  {/* Location Title on Image */}
                  <div className="absolute bottom-3 left-4 text-left">
                    <span className="text-[10px] text-taxi-yellow font-extrabold uppercase tracking-widest block">
                      {loc.tagline}
                    </span>
                    <h3 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-taxi-yellow" /> {loc.name}
                    </h3>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-3">
                  <p className="text-slate-500 text-xs leading-relaxed font-medium line-clamp-4">
                    {loc.description}
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-200/50">
                    <a
                      href={getWhatsAppUrl(loc.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 bg-emerald-600 text-white font-extrabold uppercase tracking-wider text-[10px] rounded-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-1"
                    >
                      <MessageSquare className="w-3.5 h-3.5" /> Book Cab
                    </a>
                    <a
                      href={`tel:${phoneNumber}`}
                      className="p-2.5 bg-slate-900 hover:bg-slate-800 text-taxi-yellow rounded-lg transition-all"
                      title="Direct Call Support"
                      aria-label={`Call to book a cab to ${loc.name}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Note Disclaimer */}
        <div className="mt-12 text-center text-slate-400 text-xs font-mono">
          🚖 *All state border entrance clearances and toll taxes to Delhi, Himachal, or J&amp;K are covered transparently as per actual official receipts.*
        </div>

      </div>
    </section>
  );
};

export default Locations;
