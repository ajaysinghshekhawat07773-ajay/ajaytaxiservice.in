// components/TaxiRates.jsx
import { Phone, MessageSquare, ArrowRight } from "lucide-react";
import swiftDzireImg from "../assets/images/regenerated_image_1795859244153.webp";
import toyotaInnovaImg from "../assets/images/regenerated_image_1795859394300.webp";
import innovaCrystaImg from "../assets/images/regenerated_image_1795859557665.webp";
import tempoCrusherImg from "../assets/images/regenerated_image_1795860556397.png";
import tempoTravellerImg from "../assets/images/regenerated_image_1795861519633.webp";
import ertigaImg from "../assets/images/regenerated_image_1795873636045.png";
import etiosImg from "../assets/images/regenerated_image_1795874432473.png";

const taxiRatesData = [
  {
    name: "HYUNDAI AURA",
    type: "Premium Sedan (Ajay Taxi)",
    capacity: "4 Passengers + 1 Driver • 2 Large Bags",
    image: swiftDzireImg,
    oneWayRate: "₹20",
    roundTripRate: "₹12",
    features: ["Dual Airbags & ABS", "Air Conditioned Cabin", "First Aid On Board", "Verified Chauffeur"]
  },
  {
    name: "TOYOTA ETIOS",
    type: "Elegant Sedan (Ajay Taxi)",
    capacity: "4 Passengers + 1 Driver • 2 Large Bags",
    image: etiosImg,
    oneWayRate: "₹22",
    roundTripRate: "₹13",
    features: ["Spacious Legroom", "Digital Fare System", "Smooth Suspensions", "All-India Tourist Permit"]
  },
  {
    name: "INNOVA CRYSTA",
    type: "High-Headed SUV (Ajay Taxi)",
    capacity: "6-7 Passengers + 1 Driver • 4 Bags",
    image: toyotaInnovaImg,
    oneWayRate: "₹36",
    roundTripRate: "₹18",
    features: ["Powerful Road Grip", "Dual Air Conditioning", "Roof Luggage Carrier", "Perfect for Family Trips"]
  },
  {
    name: "SUV RUMION/ERTIGA",
    type: "Compact Family SUV (Ajay Taxi)",
    capacity: "6-7 Passengers + 1 Driver • 3 Bags",
    image: ertigaImg,
    oneWayRate: "₹26",
    roundTripRate: "₹15",
    features: ["Smart Hybrid Tech", "Foldable Rear Seats", "Premium Ride Comfort", "Eco-Friendly Engine"]
  },
  {
    name: "INNOVA CRYSTA",
    type: "Elite Executive MPV (Ajay Taxi)",
    capacity: "7 Passengers + 1 Driver • 4 Large Bags",
    image: innovaCrystaImg,
    oneWayRate: "₹36",
    roundTripRate: "₹18",
    features: ["Leather Captain Seats", "VIP Priority Standards", "Ambient Cabin Lights", "Superior Highway Safety"]
  },
  {
    name: "URBANIA TRAVELLER",
    type: "Luxury Group Charter (Ajay Taxi)",
    capacity: "12-14 Passengers + 1 Driver • Heavy Luggage",
    image: tempoTravellerImg,
    oneWayRate: "₹60",
    roundTripRate: "₹30",
    features: ["Pushback Luxury Seats", "Surround Sound Board", "Individual AC Vents", "Expansive Cargo Space"]
  },
  {
    name: "TEMPO TRAVELLER CRUSHER",
    type: "Heavy Offroad Cruiser (Ajay Taxi)",
    capacity: "14-17 Passengers + 1 Driver • Roof Deck",
    image: tempoCrusherImg,
    oneWayRate: "₹50",
    roundTripRate: "₹22",
    features: ["Heavy Suspensions", "Wide Picture Windows", "GPS Navigation Tracked", "Ultimate Hill Climb Capability"]
  }
];

const TaxiRates = () => {
  const phoneNumber = "+917878329410";

  const getWhatsAppUrl = (carName, rateOneWay, rateRoundTrip) => {
    const text = encodeURIComponent(
      `Hi Ajay Taxi Service, I am looking to book an Ajay Taxi (${carName}) with rates (One Way: ${rateOneWay}/km, Round Trip: ${rateRoundTrip}/km). Please check driver availability.`
    );
    return `https://wa.me/917878329410?text=${text}`;
  };

  return (
    <section
      id="pricing"
      className="py-24 px-6 md:px-12 bg-slate-50 scroll-mt-14 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="text-xs uppercase tracking-[0.25em] font-extrabold text-slate-400">
            OUR TAXI RATE
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight">
            Our Certified Ajay Taxi Rates
          </h2>
          <div className="w-16 h-1.5 bg-taxi-yellow mx-auto rounded-full"></div>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Pristine vehicles, transparent distance billing, and background-certified expert drivers under the premium <strong className="text-slate-900 font-bold">Ajay Taxi</strong> brand.
          </p>
        </div>

        {/* Rates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {taxiRatesData.map((taxi, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Product Card Top */}
              <div>
                {/* Image Wrap */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-100 flex items-center justify-center">
                  <img
                    src={taxi.image}
                    alt={taxi.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 bg-slate-900/95 text-white border border-slate-800 text-[10px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider">
                    {taxi.capacity}
                  </span>
                </div>

                {/* Info and Titles */}
                <div className="p-6 pb-2 text-left space-y-2">
                  <span className="text-[10px] text-slate-400 font-extrabold tracking-wider uppercase block">
                    {taxi.type}
                  </span>
                  <h3 className="text-2xl font-black text-[#0f172a] group-hover:text-taxi-yellow transition-colors duration-300">
                    {taxi.name}
                  </h3>
                  
                  {/* Two Rates Box Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    {/* One Way Rate Info */}
                    <div className="bg-red-50/50 border border-red-200/60 p-3 rounded-2xl text-center space-y-1">
                      <div className="text-[10px] font-mono tracking-wider font-extrabold text-red-500 uppercase">
                        One Way
                      </div>
                      <div className="text-2xl font-black text-red-600">
                        {taxi.oneWayRate}<span className="text-xs font-bold text-red-400 font-mono">/km</span>
                      </div>
                    </div>

                    {/* Round Trip Rate Info */}
                    <div className="bg-blue-50/50 border border-blue-200/60 p-3 rounded-2xl text-center space-y-1">
                      <div className="text-[10px] font-mono tracking-wider font-extrabold text-blue-500 uppercase">
                        Round Trip
                      </div>
                      <div className="text-2xl font-black text-blue-600">
                        {taxi.roundTripRate}<span className="text-xs font-bold text-blue-400 font-mono">/km</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Features Pill Pack */}
                <div className="px-6 py-4 flex flex-wrap gap-1.5 justify-start">
                  {taxi.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="bg-slate-100 border border-slate-200/30 text-slate-600 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Operations */}
              <div className="p-6 pt-2 select-none border-t border-slate-100 flex items-center gap-2">
                <a
                  href={getWhatsAppUrl(taxi.name, taxi.oneWayRate, taxi.roundTripRate)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-slate-900 border border-slate-950 text-white font-extrabold uppercase tracking-widest text-[11px] rounded-xl hover:bg-slate-800 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-taxi-yellow" /> Book Now <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`tel:${phoneNumber}`}
                  className="p-3 bg-taxi-yellow text-slate-950 rounded-xl hover:bg-yellow-400 transition-all font-extrabold"
                  title="Direct Booking Line"
                  aria-label={`Call to book ${taxi.name}`}
                >
                  <Phone className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Disclosure Info Banner */}
        <div className="max-w-4xl mx-auto mt-16 p-6 bg-[#0f172a] text-white rounded-3xl flex flex-col sm:flex-row items-center gap-5 border border-slate-800">
          <div className="text-taxi-yellow shrink-0 text-4xl font-black bg-taxi-yellow/10 p-3 rounded-2xl">🚕</div>
          <div className="text-left space-y-1.5">
            <h5 className="text-sm font-extrabold text-taxi-yellow uppercase tracking-wider">Sustainable Travel Rate Guidelines</h5>
            <p className="text-xs text-slate-300 leading-relaxed font-semibold">
              To guarantee consistent safety and reliability for client commuters, outstation trips have a standard <strong className="text-white font-bold">minimum average charging run of 300 km/day</strong>. Tollway levies, state ingress fees, and terminal parking receipts are billed transparently on actual tickets. Specify your schedule and explore the state hassle-free with Ajay Taxi!
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TaxiRates;
