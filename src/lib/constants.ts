export const BUSINESS = {
  name: "Decor by Ludhiana Wale",
  shortName: "DLW",
  tagline: "Where Every Detail Becomes a Memory",
  heroHeadline: "WE TURN YOUR DREAMS INTO BEAUTIFUL CELEBRATIONS.",
  address:
    "House No. 5089, Preet Vihar Road, 280, Street No. 2, Sandhu Nagar, Haibowal Kalan, Ludhiana, Punjab 141001",
  city: "Ludhiana, Punjab",
  phoneDisplay: "097808 01607",
  phoneHref: "tel:9780801607",
  whatsappNumber: "919780801607",
  whatsappMessage:
    "Hello Decor by Ludhiana Wale! I am interested in your wedding and event decoration services. Please share your designs and packages.",
  hours: "Monday – Sunday · 9:00 AM – 9:30 PM",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=House+No.+5089,+Preet+Vihar+Road,+Street+No.+2,+Sandhu+Nagar,+Haibowal+Kalan,+Ludhiana,+Punjab+141001&output=embed",
  mapsLinkUrl:
    "https://www.google.com/maps/search/?api=1&query=House+No.+5089,+Preet+Vihar+Road,+Street+No.+2,+Sandhu+Nagar,+Haibowal+Kalan,+Ludhiana,+Punjab+141001",
};

export function getWhatsAppUrl(customMessage?: string) {
  const text = customMessage ?? BUSINESS.whatsappMessage;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  eventValue: string;
  subtitle: string;
  description: string;
  image: string;
  aspect: "portrait" | "landscape";
  highlights: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: "wedding-decoration",
    index: "01",
    title: "Wedding Decoration",
    eventValue: "Wedding Decoration",
    subtitle: "Royal Punjabi Grandeur",
    description:
      "Architectural mandaps, cascading floral canopies, crystal chandeliers, and bespoke ceremony styling crafted around your family traditions.",
    image: "/images/service-wedding.jpg",
    aspect: "portrait",
    highlights: ["Royal Mandaps", "Varmala Concepts", "Bespoke Aisle Styling"],
  },
  {
    id: "stage-decoration",
    index: "02",
    title: "Stage Decoration",
    eventValue: "Stage Decoration",
    subtitle: "Editorial Reception Stages",
    description:
      "Statement reception backdrops with sculptural floral clouds, layered silk drapery, custom brass arches, and warm cinematic lighting.",
    image: "/images/service-stage.jpg",
    aspect: "landscape",
    highlights: ["Custom Backdrops", "Warm Lighting Design", "Plush Lounge Seating"],
  },
  {
    id: "engagement-decor",
    index: "03",
    title: "Engagement Decor",
    eventValue: "Engagement Decor",
    subtitle: "Romantic Modern Setups",
    description:
      "Intimate ring ceremony stages featuring asymmetric floral rings, glowing taper candles, mirrored plinths, and dreamy twilight ambience.",
    image: "/images/service-engagement.jpg",
    aspect: "portrait",
    highlights: ["Floral Ring Arches", "Candlelit Aisles", "Couple Photo Corners"],
  },
  {
    id: "birthday-decoration",
    index: "04",
    title: "Birthday Decoration",
    eventValue: "Birthday Decoration",
    subtitle: "Chic Milestone Celebrations",
    description:
      "Refined balloon artistry, fresh floral installations, sculpted cake plinths, and themed lounge vignettes for unforgettable milestones.",
    image: "/images/service-birthday.jpg",
    aspect: "landscape",
    highlights: ["Sculpted Plinths", "Custom Theme Styling", "Artisan Balloon Work"],
  },
  {
    id: "haldi-mehndi-decor",
    index: "05",
    title: "Haldi & Mehndi Decor",
    eventValue: "Haldi & Mehndi Decor",
    subtitle: "Sunlit Courtyard Artistry",
    description:
      "Elevated marigold canopies, fragrant jasmine curtains, brass urlis, linen parasols, and vibrant artisanal seating made for joyful mornings.",
    image: "/images/service-haldi.jpg",
    aspect: "portrait",
    highlights: ["Marigold & Jasmine", "Brass Urli Accents", "Courtyard Lounge"],
  },
  {
    id: "anniversary-decoration",
    index: "06",
    title: "Anniversary Decoration",
    eventValue: "Anniversary Decoration",
    subtitle: "Timeless Candlelit Elegance",
    description:
      "Intimate dining tablescapes, crystal candelabras, bespoke floral runners, and glowing fairy-light canopies celebrating years of togetherness.",
    image: "/images/service-anniversary.jpg",
    aspect: "portrait",
    highlights: ["Candlelit Tablescapes", "Custom Signage", "Warm Canopy Lights"],
  },
  {
    id: "baby-shower",
    index: "07",
    title: "Baby Shower",
    eventValue: "Baby Shower",
    subtitle: "Soft Pastel Serenity",
    description:
      "Cloud-like blooms, warm ivory draping, delicate gold accents, and graceful photo arches designed to welcome new beginnings with warmth.",
    image: "/images/service-babyshower.jpg",
    aspect: "portrait",
    highlights: ["Cloud Floral Arches", "Pastel Palettes", "Charming Dessert Display"],
  },
  {
    id: "corporate-event-decor",
    index: "08",
    title: "Corporate Event Decor",
    eventValue: "Corporate Event Decor",
    subtitle: "Architectural Brand Galas",
    description:
      "Sophisticated gala dinners, launch stages, architectural uplighting, and refined banquet table styling engineered with executive precision.",
    image: "/images/service-corporate.jpg",
    aspect: "landscape",
    highlights: ["Stage Scenography", "Gala Table Styling", "Brand-Aligned Lighting"],
  },
];

export interface SignatureItem {
  id: string;
  tag: string;
  title: string;
  location: string;
  description: string;
  details: string[];
  image: string;
}

export const SIGNATURE_DECORATIONS: SignatureItem[] = [
  {
    id: "royal-mandaps",
    tag: "Signature I",
    title: "Royal Mandaps",
    location: "Heritage Lawns · Ludhiana",
    description:
      "Monumental carved arches layered with ivory garden roses, suspended jasmine strands, and warm crystal chandeliers that glow against twilight skies.",
    details: ["Custom carved frame", "Layered fresh florals", "Twilight pin-spot lighting"],
    image: "/images/service-wedding.jpg",
  },
  {
    id: "luxury-entrances",
    tag: "Signature II",
    title: "Luxury Entrances",
    location: "Grand Arrival Walks",
    description:
      "Dramatic arched arrival tunnels wrapped in cascading blooms, vintage brass lanterns, and mirrored walkways that set an unforgettable first impression.",
    details: ["Hanging floral canopy", "Lantern colonnades", "Reflective aisle runner"],
    image: "/images/sig-entrance.jpg",
  },
  {
    id: "floral-backdrops",
    tag: "Signature III",
    title: "Floral Backdrops",
    location: "Reception & Sangeet",
    description:
      "Sculptural organic floral walls paired with sweeping raw silk drapes and champagne gold framing, designed to look effortless from every camera angle.",
    details: ["Hand-selected blooms", "Soft silk drapery", "Architectural symmetry"],
    image: "/images/service-engagement.jpg",
  },
  {
    id: "themed-stages",
    tag: "Signature IV",
    title: "Themed Stages",
    location: "Ballroom Celebrations",
    description:
      "Tailor-made reception and sangeet stages marrying midnight blue ambience, champagne brass geometry, and cascading light for show-stopping grandeur.",
    details: ["3D visual planning", "Custom lounge styling", "Seamless stage framing"],
    image: "/images/service-stage.jpg",
  },
  {
    id: "table-setups",
    tag: "Signature V",
    title: "Elegant Table Setups",
    location: "Intimate Banquets",
    description:
      "Curated fine-dining tables dressed with warm ivory runners, soaring floral urns, flickering taper candles, antique gold chargers, and refined place details.",
    details: ["Elevated centerpieces", "Crystal taper candles", "Bespoke linen styling"],
    image: "/images/sig-table.jpg",
  },
];

export type GalleryCategory =
  | "All"
  | "Weddings & Mandaps"
  | "Stages & Entrances"
  | "Haldi & Mehndi"
  | "Tables & Details"
  | "Social Celebrations";

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Weddings & Mandaps",
  "Stages & Entrances",
  "Haldi & Mehndi",
  "Tables & Details",
  "Social Celebrations",
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  subtitle: string;
  image: string;
  tall?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Royal Chandelier Ballroom",
    category: "Stages & Entrances",
    subtitle: "Mirrored geometric backdrop bathed in chandelier glow",
    image: "/images/hero-royal.jpg",
    tall: false,
  },
  {
    id: "g2",
    title: "Palace Dome Floral Mandap",
    category: "Weddings & Mandaps",
    subtitle: "Hanging wisteria, crystal strands & carved seating",
    image: "/images/service-wedding.jpg",
    tall: false,
  },
  {
    id: "g3",
    title: "White Floral Tunnel Entrance",
    category: "Stages & Entrances",
    subtitle: "Luminous white blossom arches lined with gold chairs",
    image: "/images/sig-entrance.jpg",
    tall: false,
  },
  {
    id: "g4",
    title: "Ivory Drape Reception Stage",
    category: "Stages & Entrances",
    subtitle: "Pleated sheer drapery paired with tufted chaise lounge",
    image: "/images/service-stage.jpg",
    tall: false,
  },
  {
    id: "g5",
    title: "Heritage Saffron Haldi Courtyard",
    category: "Haldi & Mehndi",
    subtitle: "Warm marigold silk drapes with twinkling fairy lights",
    image: "/images/service-haldi.jpg",
    tall: true,
  },
  {
    id: "g6",
    title: "Circular Floral Ring Arch",
    category: "Weddings & Mandaps",
    subtitle: "Hanging glass candle globes & gilded velvet seating",
    image: "/images/service-engagement.jpg",
    tall: false,
  },
  {
    id: "g7",
    title: "Gilded Taper Tablescape",
    category: "Tables & Details",
    subtitle: "Slim brass candlesticks, crystal stems & gold chargers",
    image: "/images/sig-table.jpg",
    tall: true,
  },
  {
    id: "g8",
    title: "Pearl & Candelabra Styling",
    category: "Tables & Details",
    subtitle: "Antique gold candelabras draped in ivory silk and pearls",
    image: "/images/about-atelier.jpg",
    tall: true,
  },
  {
    id: "g9",
    title: "Joyful Marigold Haldi Ritual",
    category: "Haldi & Mehndi",
    subtitle: "Bright marigold floral curtains crafted for family warmth",
    image: "/images/gallery-haldi-ritual.jpg",
    tall: true,
  },
  {
    id: "g10",
    title: "Saffron & Rose Urli Mandala",
    category: "Haldi & Mehndi",
    subtitle: "Hand-arranged floating marigold and crimson rose artistry",
    image: "/images/gallery-marigold.jpg",
    tall: false,
  },
  {
    id: "g11",
    title: "Golden Hour Celebration",
    category: "Social Celebrations",
    subtitle: "Timeless floral bouquets and warm sunset ambience",
    image: "/images/service-anniversary.jpg",
    tall: false,
  },
  {
    id: "g12",
    title: "Executive Gala Banquet",
    category: "Social Celebrations",
    subtitle: "Fine crystal glassware and warm seasonal centerpieces",
    image: "/images/service-corporate.jpg",
    tall: false,
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    summary: "A private conversation about your vision.",
    description:
      "We listen to your story, ceremony rituals, venue architecture, colour preferences, and guest atmosphere to shape a clear creative direction.",
  },
  {
    step: "02",
    title: "Design",
    summary: "Mood boards, florals & spatial artistry.",
    description:
      "Our designers curate custom palettes, floral recipes, lighting plans, and structural sketches so you can preview every signature corner with confidence.",
  },
  {
    step: "03",
    title: "Decorate",
    summary: "Flawless on-site craftsmanship.",
    description:
      "Our seasoned crew transforms your venue ahead of schedule — dressing every arch, chandelier, table runner, and candle cluster with obsessive care.",
  },
  {
    step: "04",
    title: "Celebrate",
    summary: "Step in and cherish the moment.",
    description:
      "Walk into a glowing, unforgettable environment while our team discreetly oversees every finishing touch so you stay completely present.",
  },
];

export const WHY_CHOOSE_US = [
  {
    number: "01",
    title: "Creative Concepts",
    description:
      "Original silhouettes, curated floral pairings, and architectural stage stories designed fresh — never pulled from tired cookie-cutter catalogues.",
  },
  {
    number: "02",
    title: "Customized Designs",
    description:
      "Every palette, monogram, drapery fold, and lighting temperature is tailored specifically to your venue, outfits, and family celebrations.",
  },
  {
    number: "03",
    title: "Attention to Detail",
    description:
      "From hand-pinned blooms and seamless carpet edges to candle spacing and golden-hour symmetry, our finish holds up both in person and on camera.",
  },
  {
    number: "04",
    title: "Professional Execution",
    description:
      "Reliable timelines, transparent coordination, and a dedicated Ludhiana-based crew delivering calm, punctual handovers for every ceremony.",
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  event: string;
  location: string;
  sample: boolean;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "When we walked into our reception lawn, we literally paused in silence. The floral mandap, warm chandeliers, and mirrored aisle looked straight out of a royal magazine.",
    name: "Simranjit & Harpreet Gill",
    event: "Wedding & Reception Decor",
    location: "Ludhiana",
    sample: true,
  },
  {
    id: "t2",
    quote:
      "They turned our courtyard Haldi into the dreamiest sunlit morning. Every marigold drape and brass accent felt refined, fresh, and genuinely us — zero clutter, pure elegance.",
    name: "Mehak Kapoor",
    event: "Haldi & Mehndi Celebration",
    location: "Haibowal Kalan, Ludhiana",
    sample: true,
  },
  {
    id: "t3",
    quote:
      "From the very first mood board call to handing over the engagement stage two hours early, the professionalism and calm execution gave our entire family total peace of mind.",
    name: "Rajeev & Neha Arora",
    event: "Engagement Ceremony",
    location: "Model Town, Ludhiana",
    sample: true,
  },
  {
    id: "t4",
    quote:
      "Our annual corporate gala needed something stately and modern. Their midnight lighting, crisp stage framing, and candlelit tables elevated our brand evening effortlessly.",
    name: "Karanveer Singh Sandhu",
    event: "Corporate Gala Dinner",
    location: "Sarabha Nagar, Ludhiana",
    sample: true,
  },
];

export const EVENT_TYPE_OPTIONS = [
  "Wedding Decoration",
  "Stage Decoration",
  "Engagement Decor",
  "Haldi & Mehndi Decor",
  "Birthday Decoration",
  "Anniversary Decoration",
  "Baby Shower",
  "Corporate Event Decor",
  "Other Private Celebration",
];
