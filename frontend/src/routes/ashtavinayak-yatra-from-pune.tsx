// @ts-nocheck
import React, { useState } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { generateSEO } from '@/backend/features/seo';
import { useLanguage } from '@/routes/__root';
import { translations } from '@/frontend/core/i18n';
import { Navbar } from '@/frontend/core/Navbar';
import { FooterSection as Footer } from '@/frontend/core/Footer';
import { SchemaMarkup } from '@/frontend/shared/components/SchemaMarkup';
import {
  generateLocalBusinessSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
} from '@/backend/shared/schema-generators';
import { businessConfig } from '@/frontend/shared/config/business';
import {
  MapPin,
  Clock,
  ShieldCheck,
  Car,
  Calendar,
  CheckCircle2,
  Phone,
  ArrowRight,
  ChevronDown,
  Navigation,
  MessageSquare,
  Route as RouteIcon,
  Users,
  Utensils,
  Hotel,
  HelpCircle,
} from 'lucide-react';

export const Route = createFileRoute("/ashtavinayak-yatra-from-pune")({
  head: () => ({
    meta: generateSEO({
      title: "Ashtavinayak Yatra from Pune – Complete Tour Package",
      description:
        "Book 2D/1N Ashtavinayak Yatra from Pune in AC Force Urbania from ₹3,111/person (Group) or ₹24,000+/vehicle (Private). 8 temples, route map & itinerary.",
      canonicalUrl: "https://www.shailrajtravels.com/ashtavinayak-yatra-from-pune",
      ogImage: "https://www.shailrajtravels.com/images/ashtavinayak.jpg",
      ogImageAlt: "Ashtavinayak Yatra from Pune – Complete Tour Package by Shailraj Travels",
      keywords: [
        "Ashtavinayak tour from Pune",
        "Ashtavinayak darshan from Pune",
        "Ashtavinayak tour package",
        "Pune to Ashtavinayak distance",
        "Ashtavinayak Yatra by car",
        "Ashtavinayak Yatra from Pune",
        "Ashtavinayak 2 days tour package from Pune",
        "Ashtavinayak cab booking Pune",
        "Ashtavinayak route map from Pune",
        "Shailraj Travels Ashtavinayak",
      ],
    }),
    links: [{ rel: "canonical", href: "https://www.shailrajtravels.com/ashtavinayak-yatra-from-pune" }],
  }),
  component: AshtavinayakYatraFromPunePage,
});

const TEMPLES_DATA = [
  {
    order: 1,
    temple: "Shri Mayureshwar",
    village: "Morgaon",
    district: "Pune",
    distanceFromPune: "68 km",
    timings: "05:00 AM – 10:00 PM",
    significance: "Starting & concluding yatra shrine; peacock mount; stone fort architecture.",
  },
  {
    order: 2,
    temple: "Shri Siddhivinayak",
    village: "Siddhatek",
    district: "Ahmednagar",
    distanceFromPune: "95 km",
    timings: "05:30 AM – 09:30 PM",
    significance: "Only right-trunk Ashtavinayak idol (Navsacha Ganpati) overlooking Bhima River.",
  },
  {
    order: 3,
    temple: "Shri Ballaleshwar",
    village: "Pali",
    district: "Raigad",
    distanceFromPune: "120 km",
    timings: "05:30 AM – 10:00 PM",
    significance: "East-facing idol named after devotee Ballal; sunlit garbhagriha during equinox.",
  },
  {
    order: 4,
    temple: "Shri Varadvinayak",
    village: "Mahad",
    district: "Raigad",
    distanceFromPune: "88 km",
    timings: "05:30 AM – 09:00 PM",
    significance: "Sanctum houses the sacred Nanda Deep eternal oil lamp burning since 1892.",
  },
  {
    order: 5,
    temple: "Shri Chintamani",
    village: "Theur",
    district: "Pune",
    distanceFromPune: "27 km",
    timings: "05:30 AM – 10:00 PM",
    significance: "Dispeller of mental worries; revered shrine of Peshwa Madhavrao I.",
  },
  {
    order: 6,
    temple: "Shri Girijatmaj",
    village: "Lenyadri",
    district: "Pune",
    distanceFromPune: "95 km",
    timings: "06:00 AM – 06:30 PM",
    significance: "Carved inside Cave #7 on a hill cliff; 307 stone steps (doli available).",
  },
  {
    order: 7,
    temple: "Shri Vighnahar",
    village: "Ozar",
    district: "Pune",
    distanceFromPune: "85 km",
    timings: "05:00 AM – 10:30 PM",
    significance: "Golden shikhara & jewel-studded idol on River Kukadi; key Day-1 night halt.",
  },
  {
    order: 8,
    temple: "Shri Mahaganapati",
    village: "Ranjangaon",
    district: "Pune",
    distanceFromPune: "52 km",
    timings: "05:30 AM – 10:00 PM",
    significance: "Powerful Mahaganapati form invoked by Lord Shiva; massive stone entrance.",
  },
];

const ROUTE_LEGS = [
  { leg: "Pune (Hadapsar) → Morgaon", distance: "68 km", time: "1 hr 45 min", highway: "Saswad – Jejuri Road" },
  { leg: "Morgaon → Siddhatek", distance: "68 km", time: "1 hr 50 min", highway: "Supe – Daund – Bhima Bridge" },
  { leg: "Siddhatek → Theur", distance: "82 km", time: "2 hr 10 min", highway: "Daund – Patas – Solapur NH 65" },
  { leg: "Theur → Ranjangaon", distance: "54 km", time: "1 hr 20 min", highway: "Wagholi – Shikrapur – NH 753F" },
  { leg: "Ranjangaon → Ozar", distance: "85 km", time: "2 hr 00 min", highway: "Shirur – Alephata – Otur Road" },
  { leg: "Ozar → Lenyadri", distance: "15 km", time: "25 min", highway: "Junnar Bypass Local Corridor" },
  { leg: "Lenyadri → Mahad (Raigad)", distance: "145 km", time: "3 hr 30 min", highway: "Narayangaon – Talegaon – Expressway" },
  { leg: "Mahad → Pali", distance: "42 km", time: "1 hr 05 min", highway: "Khopoli – Pali State Highway" },
  { leg: "Pali → Pune Return", distance: "120 km", time: "2 hr 45 min", highway: "Khopoli – Mumbai-Pune Expressway" },
];

const PACKAGE_RATES = [
  {
    option: "AC Force Urbania – Group Booking",
    capacity: "Per-seat booking",
    duration: "2 Days / 1 Night",
    price: "₹3,111 / Person",
    sublabel: "Group Booking | Scheduled Departure",
    isHighlighted: true,
    bestFor: "Individuals, couples and small families joining a scheduled group tour.",
  },
  {
    option: "13-Seater Luxury AC Urbania – Private",
    capacity: "Up to 13 passengers + driver",
    duration: "2 Days / 1 Night",
    price: "₹24,000–₹28,000 / Vehicle",
    sublabel: "Private Charter | Exclusive Vehicle Booking",
    isHighlighted: false,
    bestFor: "Private family trips and small groups.",
  },
  {
    option: "17-Seater Luxury AC Urbania – Private",
    capacity: "Up to 17 passengers + driver",
    duration: "2 Days / 1 Night",
    price: "Get Private Charter Quote",
    sublabel: "Private Charter | Exclusive Vehicle Booking",
    isHighlighted: false,
    bestFor: "Large families, societies and group bookings.",
  },
];

const FAQS = [
  {
    question: "What is the total Pune to Ashtavinayak distance and how many days is the tour?",
    answer:
      "The total road distance for the complete Ashtavinayak darshan from Pune circuit is approximately 650 km to 720 km (standard ~680 km loop), requiring 16 to 18 hours of driving. Shailraj Travels completes all 8 temples comfortably in our structured 2 Days / 1 Night AC Force Urbania tour package with an overnight halt at Ozar.",
  },
  {
    question: "What is the cost of the 2-Day Ashtavinayak tour package in Force Urbania?",
    answer:
      "Scheduled Group Booking starts at ₹3,111 per person for our 2 Days / 1 Night AC Force Urbania batch. For exclusive family trips, a Private 13-Seater AC Force Urbania charter costs ₹24,000 to ₹28,000 per vehicle (covering fuel, FASTag tolls, state taxes, and driver allowance). 17-seater private charter quotes are available on request.",
  },
  {
    question: "What is the sequence of all 8 Ganpati temples in Ashtavinayak Yatra?",
    answer:
      "According to the Ganesha Purana, the traditional sequence is: 1. Mayureshwar (Morgaon), 2. Siddhivinayak (Siddhatek), 3. Ballaleshwar (Pali), 4. Varadvinayak (Mahad), 5. Chintamani (Theur), 6. Girijatmaj (Lenyadri), 7. Vighnahar (Ozar), and 8. Mahaganapati (Ranjangaon), concluding with a final thanksgiving prayer at Morgaon.",
  },
  {
    question: "Why choose AC Force Urbania over an Ashtavinayak Yatra by car or regular bus?",
    answer:
      "Many families searching for an Ashtavinayak Yatra by car find small sedans cramped on a 680 km circuit. Our Luxury AC Force Urbania gives your entire family individual pushback recliners, individual AC vents, USB charging, high-roof stand-up headroom, and smooth air suspension for zero highway fatigue.",
  },
  {
    question: "Are doli or palanquin services available at Lenyadri for senior citizens?",
    answer:
      "Yes. Reaching Shri Girijatmaj at Lenyadri involves climbing 307 stone steps. Authorized 4-porter doli (palkhi) chairs are available right at the hill base for ₹1,200 to ₹1,800 round-trip so elderly yatris can complete darshan safely.",
  },
  {
    question: "Which areas in Pune do Shailraj Travels pickups cover?",
    answer:
      "We offer punctual pickups across all of Pune and PCMC including Hadapsar, Manjri Budruk, Kothrud, Viman Nagar, Kharadi, Swargate, Shivajinagar, Wakad, Hinjewadi, Baner, Katraj, and Pimpri-Chinchwad.",
  },
];

function AshtavinayakYatraFromPunePage() {
  const { lang } = useLanguage();
  const t = translations[lang] || translations.en;

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    vehicle: "AC Force Urbania – Group Booking (₹3,111 / Person)",
    duration: "2 Days / 1 Night Package",
    pickupArea: "",
    travelDate: "",
    passengers: "4",
  });

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "*Ashtavinayak Yatra from Pune (2D / 1N Force Urbania) – Tour Inquiry*",
      `*Name:* ${formData.name || "Devotee"}`,
      `*Phone:* ${formData.phone || "Not shared"}`,
      `*Vehicle:* ${formData.vehicle}`,
      `*Package:* ${formData.duration}`,
      `*Pune Pickup:* ${formData.pickupArea || "To be confirmed"}`,
      `*Travel Date:* ${formData.travelDate || "Flexible"}`,
      `*Yatris:* ${formData.passengers}`,
      "_Please share 2D/1N Force Urbania Ashtavinayak package quote & seat availability._",
    ].join("%0A");
    window.open(`https://wa.me/919764413556?text=${msg}`, "_blank", "noopener,noreferrer");
  };

  const quickWhatsAppUrl =
    "https://wa.me/919764413556?text=Hi%20Shailraj%20Travels,%20I%20want%20to%20book%20the%202%20Days%201%20Night%20Ashtavinayak%20Yatra%20from%20Pune%20in%20Force%20Urbania.%20Please%20share%20rates%20and%20availability.";

  const touristTripSchema = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: "Ashtavinayak Yatra from Pune – Complete Tour Package",
    description:
      "Complete 2 Days / 1 Night Ashtavinayak Darshan tour package from Pune covering all 8 Swayambhu Ganpati temples (~680 km) in Luxury AC Force Urbania.",
    touristType: ["Pilgrims", "Families", "Senior Citizens"],
    provider: {
      "@type": "TravelAgency",
      name: "Shailraj Travels",
      url: "https://www.shailrajtravels.com",
      telephone: businessConfig.supportPhone,
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: 8,
      itemListElement: TEMPLES_DATA.map((tItem) => ({
        "@type": "ListItem",
        position: tItem.order,
        name: `${tItem.temple} (${tItem.village}, ${tItem.district})`,
      })),
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: "3111",
      highPrice: "28000",
      offerCount: "3",
      availability: "https://schema.org/InStock",
      url: "https://www.shailrajtravels.com/ashtavinayak-yatra-from-pune",
    },
  };

  return (
    <div className="font-sans text-slate-800 bg-white selection:bg-brand-green/20 selection:text-brand-blue-deep min-h-screen flex flex-col">
      <Navbar t={t} />
      <SchemaMarkup schema={generateLocalBusinessSchema()} />
      <SchemaMarkup schema={touristTripSchema} />
      <SchemaMarkup schema={generateFAQSchema(FAQS)} />
      <SchemaMarkup
        schema={generateBreadcrumbSchema([
          { name: "Home", url: "https://www.shailrajtravels.com" },
          { name: "Tour Packages from Pune", url: "https://www.shailrajtravels.com/tour-packages-from-pune" },
          {
            name: "Ashtavinayak Yatra from Pune",
            url: "https://www.shailrajtravels.com/ashtavinayak-yatra-from-pune",
          },
        ])}
      />

      <main className="flex-1 pt-28 sm:pt-32 lg:pt-36 pb-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs md:text-sm text-slate-500 flex flex-wrap items-center gap-2"
        >
          <Link to="/" className="hover:text-brand-green-dark transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/tour-packages-from-pune" className="hover:text-brand-green-dark transition-colors">
            Tour Packages from Pune
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Ashtavinayak Yatra from Pune</span>
        </nav>

        {/* HERO & QUICK WHATSAPP FORM */}
        <section id="introduction" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Hero Copy + Section 1 Introduction */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-green-dark">
                All 8 Ganpati Temples • ~680 km Circuit • 2 Days / 1 Night • AC Force Urbania
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-blue-deep leading-tight">
                Ashtavinayak Yatra from Pune –{" "}
                <span className="text-brand-green-dark">Complete Tour Package</span>
              </h1>

              <p className="text-base md:text-lg text-slate-700 leading-relaxed">
                Embark on the sacred <strong>Ashtavinayak tour from Pune</strong> across Maharashtra&apos;s eight self-manifested (<em>Swayambhu</em>) Lord Ganesha shrines with <strong>Shailraj Travels</strong>. Conducted strictly as a curated <strong>2 Days / 1 Night Luxury AC Force Urbania tour</strong>, our <strong>Ashtavinayak darshan from Pune</strong> delivers pushback recliner comfort, verified pure-veg dining stops, and seamless temple coordination for families and senior citizens.
              </p>

              {/* 1. Introduction to Ashtavinayak Yatra */}
              <div className="pt-2 space-y-2 border-t border-slate-200">
                <h2 className="text-xl md:text-2xl font-bold text-brand-blue-deep pt-2">
                  1. Introduction to Ashtavinayak Yatra
                </h2>
                <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                  The <strong>Ashtavinayak Yatra</strong> (&ldquo;Eight Ganeshas&rdquo;) connects eight ancient Ganpati temples spread across <strong>Pune (5 temples)</strong>, <strong>Raigad (2 temples)</strong>, and <strong>Ahmednagar (1 temple)</strong> districts. According to the <em>Ganesha Purana</em>, pilgrims begin the parikrama at <strong>Shri Mayureshwar (Morgaon)</strong> and visit each shrine to complete the spiritual circuit. Choosing an <strong>Ashtavinayak Yatra by car</strong> from Pune keeps elderly devotees comfortable on rural highways and eliminates exhausting bus waitlists.
                </p>
              </div>

              {/* Primary Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={quickWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  Book on WhatsApp (+91 97644 13556)
                </a>
                <a
                  href="tel:+919764413556"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold bg-brand-blue-deep hover:bg-slate-900 text-white shadow-sm transition-all"
                >
                  <Phone className="w-4 h-4" />
                  Call Booking Desk
                </a>
              </div>
            </div>

            {/* Right Quick Booking Form */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
                <div className="mb-4 pb-3 border-b border-slate-200">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-green-dark block">
                    Instant Quote &amp; Seat Check
                  </span>
                  <h2 className="text-lg font-extrabold text-brand-blue-deep mt-0.5">
                    Book Ashtavinayak Tour Package
                  </h2>
                </div>

                  <form onSubmit={handleWhatsAppBooking} className="space-y-3.5 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rajesh Kulkarni"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-brand-green outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Mobile / WhatsApp</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 98220 XXXXX"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-brand-green outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">Booking Option (AC Force Urbania)</label>
                      <select
                        value={formData.vehicle}
                        onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-brand-green outline-none"
                      >
                        <option>AC Force Urbania – Group Booking (₹3,111 / Person)</option>
                        <option>13-Seater Luxury AC Urbania – Private (₹24,000–₹28,000 / Vehicle)</option>
                        <option>17-Seater Luxury AC Urbania – Private (Private Charter Quote)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Tour Package</label>
                        <select
                          value={formData.duration}
                          onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-brand-green outline-none"
                        >
                          <option>2 Days / 1 Night Package</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Travel Date</label>
                        <input
                          type="date"
                          value={formData.travelDate}
                          onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-brand-green outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Pune Pickup Area</label>
                        <input
                          type="text"
                          placeholder="Hadapsar, Kothrud, Wakad..."
                          value={formData.pickupArea}
                          onChange={(e) => setFormData({ ...formData, pickupArea: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-brand-green outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">Yatris</label>
                        <input
                          type="number"
                          min="1"
                          max="30"
                          value={formData.passengers}
                          onChange={(e) => setFormData({ ...formData, passengers: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-brand-green outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl font-bold bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Send Inquiry on WhatsApp
                    </button>
                    <p className="text-[11px] text-slate-500 text-center">
                      No advance required to check dates • Direct reply from Shailraj Travels Hadapsar desk
                    </p>
                  </form>
                </div>
              </div>
          </div>
        </section>

        {/* SECTION 4: TOTAL DISTANCE AND ESTIMATED TRAVEL TIME */}
        <section id="distance-travel-time" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-green">
                  Key Distance & Travel Time Snapshot
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold mt-1">
                  Pune to Ashtavinayak Distance &amp; Estimated Travel Time
                </h2>
              </div>
              <Link
                to="/tours/pune-to-ashtavinayak-darshan"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green hover:underline shrink-0"
              >
                View Live Tour Schedule <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <RouteIcon className="w-6 h-6 text-brand-green mb-2.5" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Total Circuit Distance</div>
                <div className="text-2xl font-extrabold mt-1">650 – 720 km</div>
                <p className="text-xs text-slate-300 mt-1">
                  Standard loop (~680 km) covering all 8 shrines from &amp; back to Pune.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <Clock className="w-6 h-6 text-amber-400 mb-2.5" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Estimated Drive Time</div>
                <div className="text-2xl font-extrabold mt-1">16 – 18 Hours</div>
                <p className="text-xs text-slate-300 mt-1">
                  Divided cleanly across Day 1 (~7.5 hrs) &amp; Day 2 (~9.5 hrs driving).
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <Calendar className="w-6 h-6 text-sky-400 mb-2.5" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Recommended Duration</div>
                <div className="text-2xl font-extrabold mt-1">2 Days / 1 Night</div>
                <p className="text-xs text-slate-300 mt-1">
                  Night halt at Ozar Bhakta Niwas or Narayangaon for zero fatigue.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <Car className="w-6 h-6 text-emerald-400 mb-2.5" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Dedicated Tour Vehicle</div>
                <div className="text-2xl font-extrabold mt-1">AC Force Urbania</div>
                <p className="text-xs text-slate-300 mt-1">
                  Group seats from ₹3,111/person or Private Charter ₹24,000+/vehicle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: COMPLETE ROUTE MAP FROM PUNE */}
        <section id="route-map" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-dark bg-brand-green/10 px-3 py-1 rounded-full">
              2. Highway Corridor & Sequence
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-blue-deep mt-3">
              Complete Ashtavinayak Route Map from Pune
            </h2>
            <p className="mt-2 text-slate-600 text-sm md:text-base">
              Our chauffeurs follow an optimized geographic loop via Saswad–Jejuri, NH 65, NH 60, and the Mumbai-Pune Expressway so you cover every shrine smoothly without backtracking.
            </p>
          </div>

          {/* Visual Route Pills */}
          <div className="bg-brand-mist/60 border border-brand-green/20 rounded-3xl p-5 sm:p-6 mb-8">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold text-brand-blue-deep">
              {[
                "Pune Pickup (05:30 AM)",
                "1. Morgaon",
                "2. Siddhatek",
                "3. Theur",
                "4. Ranjangaon",
                "Night Halt: Ozar",
                "5. Ozar",
                "6. Lenyadri",
                "7. Mahad",
                "8. Pali",
                "Return Pune",
              ].map((stop, idx, arr) => (
                <React.Fragment key={stop}>
                  <span
                    className={`px-3 py-1.5 rounded-xl border ${
                      stop.includes("Night Halt")
                        ? "bg-amber-100 text-amber-900 border-amber-300"
                        : stop.includes("Pune")
                          ? "bg-brand-blue-deep text-white border-brand-blue-deep"
                          : "bg-white text-brand-blue-deep border-slate-200 shadow-xs"
                    }`}
                  >
                    {stop}
                  </span>
                  {idx < arr.length - 1 && <ArrowRight className="w-4 h-4 text-brand-green-dark shrink-0" />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Infographic Map */}
            <div className="lg:col-span-6 bg-slate-950 rounded-3xl overflow-hidden shadow-lg border border-slate-200">
              <img
                src="/images/ashtavinayak-route-map-infographic.svg"
                alt="Complete Ashtavinayak Yatra Route Map from Pune showing all 8 Ganpati temples and distances"
                className="w-full h-auto block"
                loading="lazy"
                width={1200}
                height={720}
              />
            </div>

            {/* Leg-by-Leg Driving Table */}
            <div className="lg:col-span-6 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h3 className="font-bold text-brand-blue-deep text-base flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-brand-green-dark" />
                  Temple-to-Temple Driving Distance Chart
                </h3>
                <span className="text-xs font-semibold text-slate-500">~679 km Total</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-brand-blue-deep text-white">
                    <tr>
                      <th className="p-3 font-bold">Route Leg</th>
                      <th className="p-3 font-bold">Distance</th>
                      <th className="p-3 font-bold">Drive Time</th>
                      <th className="p-3 font-bold hidden sm:table-cell">Highway</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ROUTE_LEGS.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50">
                        <td className="p-3 font-semibold text-slate-800">{row.leg}</td>
                        <td className="p-3 font-bold text-brand-green-dark">{row.distance}</td>
                        <td className="p-3 text-slate-600">{row.time}</td>
                        <td className="p-3 text-slate-500 hidden sm:table-cell">{row.highway}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: ALL 8 GANPATI TEMPLES AND THEIR DISTANCES */}
        <section id="eight-temples" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-dark bg-brand-green/10 px-3 py-1 rounded-full">
              3. Sacred 8-Temple Reference
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-blue-deep mt-3">
              All 8 Ashtavinayak Ganpati Temples &amp; Distances from Pune
            </h2>
            <p className="mt-2 text-slate-600 text-sm md:text-base">
              Verified scriptural order, district locations, direct road distances from Pune, and darshan timings for all eight shrines.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-brand-blue-deep text-white">
                  <tr>
                    <th className="p-3.5 font-bold">#</th>
                    <th className="p-3.5 font-bold">Ganpati Temple</th>
                    <th className="p-3.5 font-bold">Location (District)</th>
                    <th className="p-3.5 font-bold">Distance from Pune</th>
                    <th className="p-3.5 font-bold">Darshan Timings</th>
                    <th className="p-3.5 font-bold">Highlight &amp; Scriptural Significance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {TEMPLES_DATA.map((item) => (
                    <tr key={item.order} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3.5 font-extrabold text-brand-blue-deep">{item.order}</td>
                      <td className="p-3.5 font-bold text-slate-900">{item.temple}</td>
                      <td className="p-3.5 text-slate-700">
                        {item.village} <span className="text-slate-400">({item.district})</span>
                      </td>
                      <td className="p-3.5 font-bold text-brand-green-dark">{item.distanceFromPune}</td>
                      <td className="p-3.5 text-slate-600 whitespace-nowrap">{item.timings}</td>
                      <td className="p-3.5 text-slate-600">{item.significance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 5: TWO-DAY ITINERARY */}
        <section id="two-day-itinerary" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-dark bg-brand-green/10 px-3 py-1 rounded-full">
              4. Complete 2-Day Yatra Plan
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-blue-deep mt-3">
              Recommended 2-Day Ashtavinayak Yatra Itinerary from Pune
            </h2>
            <p className="mt-2 text-slate-600 text-sm md:text-base">
              Built to fit comfortably into a Saturday–Sunday weekend without late-night driving, tackling Lenyadri&apos;s 307 hill steps in cool morning hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Day 1 */}
            <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <span className="px-3.5 py-1 rounded-full bg-brand-blue/10 text-brand-blue-deep text-xs font-extrabold uppercase tracking-wider">
                  Day 1 • Pune East &amp; Central Shrines
                </span>
                <span className="text-xs font-bold text-slate-500">4 Temples • ~270 km</span>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm text-slate-700">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>05:30 AM – Pune Doorstep Pickup:</strong> Luxury AC Force Urbania arrives at your pickup point in Hadapsar, Kothrud, Viman Nagar, Wakad, or Swargate.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>07:00 AM – Shri Mayureshwar (Morgaon):</strong> Begin yatra rituals &amp; morning darshan with breakfast stop en route.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>10:30 AM – Shri Siddhivinayak (Siddhatek):</strong> Cross the Bhima river bridge for darshan of the right-trunk Ganesha.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>01:30 PM – Shri Chintamani (Theur):</strong> Pure vegetarian Maharashtrian thali lunch followed by peaceful darshan.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>04:30 PM – Shri Mahaganapati (Ranjangaon):</strong> Evening aarti darshan, followed by drive to Ozar for comfortable night stay at Bhakta Niwas or Narayangaon hotel.
                  </span>
                </li>
              </ul>
            </div>

            {/* Day 2 */}
            <div className="bg-white rounded-3xl border-2 border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <span className="px-3.5 py-1 rounded-full bg-brand-green/10 text-brand-green-dark text-xs font-extrabold uppercase tracking-wider">
                  Day 2 • Junnar Hills, Raigad &amp; Pune Return
                </span>
                <span className="text-xs font-bold text-slate-500">4 Temples • ~380 km</span>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm text-slate-700">
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>06:00 AM – Shri Vighnahar (Ozar):</strong> Fresh early-morning darshan on the banks of River Kukadi before weekend rush.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>07:30 AM – Shri Girijatmaj (Lenyadri):</strong> Climb the 307 shaded cave steps in cool morning air (4-porter doli / palkhi arranged for seniors).
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>01:45 PM – Shri Varadvinayak (Mahad):</strong> Drive via Mumbai-Pune Expressway to Raigad; enter sanctum to touch the holy idol and enjoy lunch.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>04:15 PM – Shri Ballaleshwar (Pali):</strong> Complete the eighth darshan at the grand stone shrine near Sarasgad fort.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-dark shrink-0 mt-0.5" />
                  <span>
                    <strong>09:00 PM – Pune Drop:</strong> Smooth evening return via Expressway straight to your Pune home doorstep.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
            <span className="text-slate-700">
              Explore our step-by-step{" "}
              <Link to="/facts/ashtavinayak-yatra-facts" className="font-semibold text-brand-blue-deep hover:underline">
                Ashtavinayak Yatra Facts
              </Link>
              ,{" "}
              <Link to="/resources/ashtavinayak-yatra-packing-list" className="font-semibold text-brand-blue-deep hover:underline">
                Packing List
              </Link>
              ,{" "}
              <Link to="/compare/ashtavinayak-vs-saptashrungi" className="font-semibold text-brand-blue-deep hover:underline">
                Ashtavinayak vs Saptashrungi Comparison
              </Link>
              , and{" "}
              <Link to="/pilgrimage-tours-from-pune" className="font-semibold text-brand-blue-deep hover:underline">
                Pilgrimage Tours from Pune
              </Link>
              .
            </span>
            <Link
              to="/blog/ashtavinayak-darshan-from-pune"
              className="font-bold text-brand-blue-deep hover:text-brand-green-dark flex items-center gap-1 shrink-0"
            >
              Read Complete Ashtavinayak Guide <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* SECTION 6: TOUR PACKAGE AND FACILITIES */}
        <section id="package-facilities" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-dark bg-brand-green/10 px-3 py-1 rounded-full">
              5. Force Urbania 2D / 1N Package
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-blue-deep mt-3">
              2 Days / 1 Night Force Urbania Package &amp; Facilities
            </h2>
            <p className="mt-2 text-slate-600 text-sm md:text-base">
              Choose between individual <strong>Per-Person Group Seats</strong> or an exclusive <strong>Private Vehicle Charter</strong> in Luxury AC Force Urbania.
            </p>
          </div>

          {/* Visual Group vs Private Distinction Banners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50/70 p-5 flex items-center justify-between gap-4 shadow-xs">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  🟢 Group Booking • Scheduled Departure
                </span>
                <div className="text-2xl font-extrabold text-emerald-900 mt-1.5">
                  ₹3,111 <span className="text-sm font-bold text-emerald-700">/ Person</span>
                </div>
                <p className="text-xs text-emerald-800/80 mt-0.5">
                  Best for solo yatris, couples &amp; small families joining our 2D/1N batch
                </p>
              </div>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition-colors"
              >
                Book Seat &rarr;
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 flex items-center justify-between gap-4 shadow-xs">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-blue-deep bg-slate-200/80 px-2.5 py-0.5 rounded-full">
                  Private Charter • Exclusive Vehicle Booking
                </span>
                <div className="text-2xl font-extrabold text-brand-blue-deep mt-1.5">
                  ₹24,000 onwards <span className="text-sm font-bold text-slate-600">/ Vehicle</span>
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  Charged per full 13/17-seater Urbania vehicle (not per person)
                </p>
              </div>
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-brand-blue-deep hover:bg-slate-900 text-white text-xs font-bold shrink-0 transition-colors"
              >
                Get Charter Quote &rarr;
              </a>
            </div>
          </div>

          {/* Vehicle Rate Table */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-3">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead className="bg-brand-blue-deep text-white">
                  <tr>
                    <th className="p-4 font-bold">Booking Option</th>
                    <th className="p-4 font-bold">Capacity</th>
                    <th className="p-4 font-bold">Duration</th>
                    <th className="p-4 font-bold">Pricing (2 Days / 1 Night)</th>
                    <th className="p-4 font-bold">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PACKAGE_RATES.map((pkg, idx) => (
                    <tr key={idx} className={pkg.isHighlighted ? "bg-emerald-50/40 hover:bg-emerald-50/70" : "hover:bg-slate-50"}>
                      <td className="p-4 font-bold text-slate-900">{pkg.option}</td>
                      <td className="p-4 text-slate-700">{pkg.capacity}</td>
                      <td className="p-4 font-semibold text-slate-800">{pkg.duration}</td>
                      <td className="p-4">
                        <span className={`font-extrabold block ${pkg.isHighlighted ? "text-emerald-700 text-base" : "text-brand-blue-deep"}`}>
                          {pkg.isHighlighted ? `🟢 ${pkg.price}` : pkg.price}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 block mt-0.5">
                          {pkg.sublabel}
                        </span>
                      </td>
                      <td className="p-4 text-slate-600">{pkg.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 bg-amber-50/70 border border-amber-200 rounded-xl px-4 py-3 mb-8">
            <strong className="text-amber-900">Important:</strong> The <strong>₹3,111</strong> price is <strong>per person</strong> for scheduled group bookings. Private Urbania charter pricing of <strong>₹24,000–₹28,000</strong> is charged <strong>per vehicle, not per person</strong>. Final pricing may vary depending on vehicle selection, travel date, and availability.
          </p>

          {/* 6 Facilities Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: MapPin,
                title: "Doorstep Pune & PCMC Pickup",
                desc: "On-time 05:30 AM pickup from Hadapsar, Manjri, Kothrud, Viman Nagar, Wakad, Hinjewadi, Baner & Swargate.",
              },
              {
                icon: ShieldCheck,
                title: "All Tolls, FASTag & Permits Included",
                desc: "Mumbai-Pune Expressway tolls, state border taxes, temple parking fees & driver bata included upfront.",
              },
              {
                icon: Users,
                title: "Senior Citizen & Doli Support",
                desc: "Step-by-step guidance at Lenyadri caves (doli arrangement) and low-floor vehicle boarding.",
              },
              {
                icon: Hotel,
                title: "Ozar Bhakta Niwas Assistance",
                desc: "Complimentary booking help for clean family AC suites at Shri Vighnahar Bhakta Niwas or Narayangaon.",
              },
              {
                icon: Utensils,
                title: "Pure Vegetarian & Sattvic Dining",
                desc: "Chauffeurs stop strictly at clean, vetted vegetarian Maharashtrian thali halls and highway plazas.",
              },
              {
                icon: Car,
                title: "Devotional, Experienced Drivers",
                desc: "Polite Maharashtrian drivers familiar with rural shortcuts, temple rush hours & cleanest washrooms.",
              },
            ].map((fac, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-green-dark flex items-center justify-center mb-3">
                  <fac.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-brand-blue-deep mb-1.5">{fac.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{fac.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 7: FREQUENTLY ASKED QUESTIONS */}
        <section id="faqs" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-dark bg-brand-green/10 px-3 py-1 rounded-full">
              6. Pilgrim Queries Answered
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-blue-deep mt-3">
              Frequently Asked Questions About Ashtavinayak Yatra from Pune
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-brand-blue-deep hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm sm:text-base">
                      <HelpCircle className="w-4 h-4 text-brand-green-dark shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-brand-green-dark" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 8: WHATSAPP BOOKING CTA */}
        <section id="book-whatsapp" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-gradient-to-r from-brand-blue-deep via-slate-900 to-brand-blue-deep text-white rounded-3xl p-8 md:p-12 text-center shadow-2xl border border-slate-800">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-brand-green mb-3">
              Ready for Your Sacred Journey?
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3">
              Book Your Ashtavinayak Yatra from Pune Today
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base mb-7 leading-relaxed">
              Reserve your 2 Days / 1 Night Luxury AC Force Urbania tour directly with Shailraj Travels (Gopal Patti, Manjri Budruk, Hadapsar, Pune). Instant transparent quotes on WhatsApp.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={quickWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-extrabold bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-lg transition-transform hover:scale-[1.02]"
              >
                <MessageSquare className="w-5 h-5" />
                Chat on WhatsApp (+91 97644 13556)
              </a>
              <a
                href="tel:+919764413556"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl font-extrabold bg-white text-brand-blue-deep hover:bg-slate-100 shadow-lg transition-transform hover:scale-[1.02]"
              >
                <Phone className="w-5 h-5" />
                Call +91 97644 13556
              </a>
              <Link
                to="/tours"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-bold border border-white/30 text-white hover:bg-white/10 transition-colors"
              >
                View All Tour Packages <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer t={t} lang={lang} />
    </div>
  );
}
