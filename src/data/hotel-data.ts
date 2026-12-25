export const GOOGLE_MAPS_URL = "https://share.google/cEWQzKAGwgxkMvcsX";

export type RoomId =
  | "standard-deluxe-ac"
  | "family-room"
  | "suite-2br"
  | "temple-board";

export interface PartnerRate {
  id: string;
  roomId: RoomId;
  provider: string;
  price: number;
  roomLabel: string;
  guests: string;
  cooling: "AC" | "Non-AC / AC";
  layout: string;
  sponsored?: boolean;
  featured?: boolean;
  freeCancellation: boolean;
  badge?: string;
}

export interface RoomType {
  id: RoomId;
  name: string;
  subtitle: string;
  description: string;
  layoutNote: string;
  image: string;
  guests: number;
  guestsLabel: string;
  cooling: "AC" | "Non-AC / AC";
  basePrice: number;
  taxEstimate: number;
  freeCancellation: boolean;
  amenities: string[];
  rates: PartnerRate[];
}

export interface NearbyPlace {
  name: string;
  rating: number;
  reviews: string;
  travelTime: string;
  travelMinutes: number;
  category: "Temples" | "Nature & Lakes" | "Culture & Museums" | "Family Fun";
  description: string;
  image?: string;
}

export interface SimilarHotel {
  name: string;
  price: number;
  provider: string;
  rating: number;
  reviews: string;
  stars?: string;
  highlights: string[];
  ctaLabel: string;
  sponsored?: boolean;
}

export interface GalleryItem {
  src: string;
  title: string;
  caption: string;
  category: "Exterior" | "Rooms" | "Food & drink" | "Heritage";
}

export interface ReviewItem {
  author: string;
  rating: number;
  quote: string;
  tag: string;
  sentiment: "positive" | "note";
}

export const ROOM_TYPES: RoomType[] = [
  {
    id: "standard-deluxe-ac",
    name: "Standard / Deluxe A/C Room",
    subtitle: "~248–250 sq ft · Up to 2–3 Adults",
    description:
      "Double/queen bed with attached bath, A/C, and TV. Up to 2–3 adults; some listings note extra-person charges (~₹400).",
    layoutNote: "~248–250 sq ft; double/queen bed, attached bath, A/C, TV",
    image: "/images/deluxe-room.jpg",
    guests: 3,
    guestsLabel: "Up to 2–3 adults",
    cooling: "AC",
    basePrice: 2500,
    taxEstimate: 300,
    freeCancellation: true,
    amenities: [
      "~248–250 sq ft",
      "Double / Queen Bed",
      "Air Conditioned (A/C)",
      "Attached Bath & TV",
      "7 Min Walk to Temple",
    ],
    rates: [
      {
        id: "rate-standard-deluxe-ac",
        roomId: "standard-deluxe-ac",
        provider: "Damodar Dham · Tariff",
        price: 2500,
        roomLabel: "Standard / Deluxe A/C Room",
        guests: "Up to 2–3 adults",
        cooling: "AC",
        layout: "~248–250 sq ft; double/queen bed",
        featured: true,
        freeCancellation: true,
        badge: "Popular AC",
      },
    ],
  },
  {
    id: "family-room",
    name: "Family Room",
    subtitle: "A/C Family Setup · Extra Bedding",
    description:
      "A/C room with extra bedding and family setup designed for comfortable group and family stays near Shrinathji Temple.",
    layoutNote: "A/C room with extra bedding/family setup",
    image: "/images/standard-room.jpg",
    guests: 4,
    guestsLabel: "Group / family stays",
    cooling: "AC",
    basePrice: 5000,
    taxEstimate: 600,
    freeCancellation: true,
    amenities: [
      "Air Conditioned (A/C)",
      "Extra Bedding Setup",
      "Group & Family Friendly",
      "Indoor Parking Access",
      "Attached Washroom",
    ],
    rates: [
      {
        id: "rate-family-room",
        roomId: "family-room",
        provider: "Damodar Dham · Direct Listing",
        price: 5000,
        roomLabel: "Family Room",
        guests: "Group / family stays",
        cooling: "AC",
        layout: "A/C room with extra bedding/family setup",
        featured: true,
        freeCancellation: true,
        badge: "Family Stay",
      },
    ],
  },
  {
    id: "suite-2br",
    name: "Suite / 2-Bedroom Suite",
    subtitle: "~549–550 sq ft · Up to 4–5 Adults",
    description:
      "Spacious suite with 2 bedrooms and bathrooms in select layouts. Ideal for up to 4–5 adults; select units mention scenic views.",
    layoutNote: "~549–550 sq ft; 2 bedrooms/bathrooms in select layouts",
    image: "/images/suite-warm.jpg",
    guests: 5,
    guestsLabel: "Up to 4–5 adults",
    cooling: "AC",
    basePrice: 4000,
    taxEstimate: 480,
    freeCancellation: true,
    amenities: [
      "~549–550 sq ft",
      "2 Bedrooms in Select Layouts",
      "Air Conditioned (A/C)",
      "Up to 4–5 Adults",
      "Select Units with Views",
    ],
    rates: [
      {
        id: "rate-suite-2br",
        roomId: "suite-2br",
        provider: "Damodar Dham · Tariff",
        price: 4000,
        roomLabel: "Suite / 2-Bedroom Suite",
        guests: "Up to 4–5 adults",
        cooling: "AC",
        layout: "~549–550 sq ft; 2 bedrooms/bathrooms",
        featured: true,
        freeCancellation: true,
        badge: "Spacious Suite",
      },
    ],
  },
  {
    id: "temple-board",
    name: "Temple-Board Tariff Listings",
    subtitle: "Trust / Board-Governed Options",
    description:
      "Non-AC double, Deluxe AC double, or 4-bed family options. Trust/board-governed listings vary from commercial OTA rates.",
    layoutNote: "Non-AC double, Deluxe AC double, or 4-bed family options",
    image: "/images/g3.jpg",
    guests: 2,
    guestsLabel: "Trust / board-governed stay",
    cooling: "Non-AC / AC",
    basePrice: 450,
    taxEstimate: 54,
    freeCancellation: true,
    amenities: [
      "Non-AC / AC Options",
      "Double & 4-Bed Layouts",
      "Board-Governed Tariff",
      "Economical Pilgrim Stay",
      "Close to Temple",
    ],
    rates: [
      {
        id: "rate-temple-board",
        roomId: "temple-board",
        provider: "Third-Party Board Listing",
        price: 450,
        roomLabel: "Temple-Board Tariff Listings",
        guests: "Non-AC double / Deluxe AC / 4-bed",
        cooling: "Non-AC / AC",
        layout: "Trust/board-governed options",
        freeCancellation: true,
        badge: "Budget Option",
      },
    ],
  },
];

export const ALL_PARTNER_RATES: PartnerRate[] = [
  {
    id: "rate-standard-deluxe-ac",
    roomId: "standard-deluxe-ac",
    provider: "Standard / Deluxe A/C",
    price: 2500,
    roomLabel: "Standard / Deluxe A/C Room",
    guests: "Up to 2–3 adults",
    cooling: "AC",
    layout: "~248–250 sq ft; double/queen bed",
    featured: true,
    freeCancellation: true,
    badge: "Popular AC",
  },
  {
    id: "rate-family-room",
    roomId: "family-room",
    provider: "Family Room",
    price: 5000,
    roomLabel: "Family Room",
    guests: "Group / family stays",
    cooling: "AC",
    layout: "A/C room with extra bedding/family setup",
    featured: true,
    freeCancellation: true,
    badge: "Family Stay",
  },
  {
    id: "rate-suite-2br",
    roomId: "suite-2br",
    provider: "Suite / 2-Bedroom Suite",
    price: 4000,
    roomLabel: "Suite / 2-Bedroom Suite",
    guests: "Up to 4–5 adults",
    cooling: "AC",
    layout: "~549–550 sq ft; 2 bedrooms/bathrooms",
    featured: true,
    freeCancellation: true,
    badge: "Spacious Suite",
  },
  {
    id: "rate-temple-board",
    roomId: "temple-board",
    provider: "Temple-Board Tariff",
    price: 450,
    roomLabel: "Temple-Board Tariff Listings",
    guests: "Non-AC double / Deluxe AC / 4-bed",
    cooling: "Non-AC / AC",
    layout: "Trust/board-governed options",
    freeCancellation: true,
    badge: "Budget Option",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/haveli-courtyard.jpg",
    title: "Heritage Courtyard & Arches",
    caption: "Peaceful Rajasthani arched courtyard atmosphere inspired by Nathdwara hospitality",
    category: "Exterior",
  },
  {
    src: "/images/standard-room.jpg",
    title: "Standard Room Interior",
    caption: "Warm wooden finish and serene lighting for restful pilgrimage nights",
    category: "Rooms",
  },
  {
    src: "/images/suite-warm.jpg",
    title: "Family 4-Bed AC Room",
    caption: "Spacious AC room with 4 beds ideal for families traveling with children",
    category: "Rooms",
  },
  {
    src: "/images/deluxe-room.jpg",
    title: "Daylit Guest Accommodation",
    caption: "Crisp bedding and airy natural light before morning mangla darshan",
    category: "Rooms",
  },
  {
    src: "/images/dining-indian.jpg",
    title: "Pure Vegetarian Mewari Flavours",
    caption: "Warm sattvic Indian curries & rice served across Nathdwara dining halls",
    category: "Food & drink",
  },
  {
    src: "/images/g3.jpg",
    title: "Quiet Night Comfort",
    caption: "Clean, calm interiors designed for pilgrims returning from evening aarti",
    category: "Rooms",
  },
  {
    src: "/images/rajsamand-lake.jpg",
    title: "Rajsamand Lake Pavilions",
    caption: "Historic 17th-century carved marble ghats — 30 mins from Damodar Dham",
    category: "Heritage",
  },
  {
    src: "/images/rajsamand-carvings.jpg",
    title: "Carved Mewar Architecture",
    caption: "Intricate traditional stone artwork across the Rajsamand heritage belt",
    category: "Heritage",
  },
];

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    name: "Shrinathji Temple",
    rating: 4.7,
    reviews: "24.9K",
    travelTime: "7 mins",
    travelMinutes: 7,
    category: "Temples",
    description:
      "Hindu temple & popular pilgrimage site honoring Shrinathji, with scheduled rituals & viewing times.",
    image: "/images/rajsamand-carvings.jpg",
  },
  {
    name: "Statue of Belief",
    rating: 4.7,
    reviews: "18.3K",
    travelTime: "9 mins",
    travelMinutes: 9,
    category: "Temples",
    description:
      "Vishwas Swaroopam — iconic monumental landmark just 2 km from Damodar Dham.",
    image: "/images/heritage-arch.jpg",
  },
  {
    name: "Rajsamand Lake",
    rating: 4.6,
    reviews: "1.3K",
    travelTime: "30 mins",
    travelMinutes: 30,
    category: "Nature & Lakes",
    description:
      "Circa-17th-century reservoir ringed with carved pavilions, a popular site for picnics & boat rides.",
    image: "/images/rajsamand-lake.jpg",
  },
  {
    name: "Dwarkadhish Temple",
    rating: 4.6,
    reviews: "100",
    travelTime: "5 mins",
    travelMinutes: 5,
    category: "Temples",
    description: "Revered local point of interest just 5 minutes from the hotel.",
  },
  {
    name: "Maharana Pratap Museum",
    rating: 4.5,
    reviews: "19.6K",
    travelTime: "31 mins",
    travelMinutes: 31,
    category: "Culture & Museums",
    description:
      "Exhibits & a sound/light show about Maharana Pratap & the Battle of Haldighati, fought here in 1576.",
  },
  {
    name: "Pratap Celebrity Wax museum Nathdwara",
    rating: 4.8,
    reviews: "9.9K",
    travelTime: "8 mins",
    travelMinutes: 8,
    category: "Culture & Museums",
    description: "Popular family-friendly wax museum attraction in Nathdwara.",
  },
  {
    name: "SR Water Park",
    rating: 4.2,
    reviews: "141",
    travelTime: "19 mins",
    travelMinutes: 19,
    category: "Family Fun",
    description: "Refreshing recreational water park suitable for visiting families.",
  },
  {
    name: "Kailasha - The Snow Park",
    rating: 4.8,
    reviews: "9.7K",
    travelTime: "8 mins",
    travelMinutes: 8,
    category: "Family Fun",
    description: "Indoor snow park attraction offering cool fun for kids and groups.",
  },
  {
    name: "Light and Sound Show",
    rating: 4.6,
    reviews: "61",
    travelTime: "9 mins",
    travelMinutes: 9,
    category: "Culture & Museums",
    description: "Evening heritage light and sound showcase near central Nathdwara.",
  },
  {
    name: "Tatpadam Upvan",
    rating: 4.5,
    reviews: "39",
    travelTime: "9 mins",
    travelMinutes: 9,
    category: "Nature & Lakes",
    description: "Tranquil garden and spiritual park retreat close to Rampura.",
  },
  {
    name: "Museum Of Grace",
    rating: 4.9,
    reviews: "2.4K",
    travelTime: "9 mins",
    travelMinutes: 9,
    category: "Culture & Museums",
    description: "Highly rated cultural museum celebrating devotion, art, and heritage.",
  },
  {
    name: "Ganesh Tekri",
    rating: 4.7,
    reviews: "404",
    travelTime: "8 mins",
    travelMinutes: 8,
    category: "Temples",
    description: "Hilltop shrine offering scenic views over Nathdwara town.",
  },
  {
    name: "World of Ganesha",
    rating: 4.9,
    reviews: "897",
    travelTime: "9 mins",
    travelMinutes: 9,
    category: "Temples",
    description: "Celebrated spiritual art and devotional experience honoring Lord Ganesha.",
  },
  {
    name: "Chetak Samadhi Haldighati",
    rating: 4.6,
    reviews: "2.2K",
    travelTime: "30 mins",
    travelMinutes: 30,
    category: "Culture & Museums",
    description:
      "Stone memorial marking the spot where the revered war horse, Chetak, died, with a small museum.",
  },
  {
    name: "Charbhuja Ji Temple",
    rating: 4.7,
    reviews: "31",
    travelTime: "10 mins",
    travelMinutes: 10,
    category: "Temples",
    description: "Sacred temple point of interest just 10 minutes away.",
  },
];

export const SIMILAR_HOTELS: SimilarHotel[] = [
  {
    name: "Radisson Hotel Nathdwara",
    price: 5533,
    provider: "Radissonhotels.com",
    rating: 4.6,
    reviews: "1.8K",
    stars: "5-star hotel",
    highlights: ["Spa", "Pool"],
    ctaLabel: "Visit official site",
    sponsored: true,
  },
  {
    name: "Dhiraj Dham",
    price: 4185,
    provider: "Booking.com",
    rating: 4.1,
    reviews: "2.2K",
    highlights: ["Parking", "Free Wi-Fi"],
    ctaLabel: "Visit Booking.com",
    sponsored: true,
  },
  {
    name: "The Marutinandan Grand, Nathdwara",
    price: 5625,
    provider: "Agoda",
    rating: 4.5,
    reviews: "5.7K",
    stars: "5-star hotel",
    highlights: ["Free cancellation", "Spa"],
    ctaLabel: "Visit Agoda",
    sponsored: true,
  },
  {
    name: "Garden View Hotel",
    price: 2732,
    provider: "MakeMyTrip.com",
    rating: 4.2,
    reviews: "476",
    stars: "2-star hotel",
    highlights: ["Free cancellation", "Pool"],
    ctaLabel: "Visit MakeMyTrip.com",
    sponsored: true,
  },
  {
    name: "Hotel Haridarshan",
    price: 1116,
    provider: "Booking.com",
    rating: 3.4,
    reviews: "437",
    stars: "2-star hotel",
    highlights: ["Pet-friendly", "Wi-Fi"],
    ctaLabel: "Visit Booking.com",
    sponsored: true,
  },
  {
    name: "Shri Vallabh Vilas Lords Plaza",
    price: 11296,
    provider: "Skyscanner",
    rating: 4.2,
    reviews: "885",
    stars: "4-star hotel",
    highlights: ["Free parking", "Parking"],
    ctaLabel: "Visit Skyscanner",
    sponsored: true,
  },
  {
    name: "The Sky Comfort Hotel Shreenath 10 Meters from Shreenathji Temple",
    price: 4006,
    provider: "Booking.com",
    rating: 4.6,
    reviews: "324",
    highlights: ["Parking", "Free Wi-Fi"],
    ctaLabel: "Visit Booking.com",
    sponsored: true,
  },
  {
    name: "The Sky Imperial Hotel Sugam",
    price: 5198,
    provider: "Booking.com",
    rating: 4.8,
    reviews: "1.4K",
    stars: "4-star hotel",
    highlights: ["Free Wi-Fi", "Free breakfast"],
    ctaLabel: "Visit Booking.com",
    sponsored: true,
  },
  {
    name: "Hotel Vaikunth By Adamo",
    price: 2646,
    provider: "Booking.com",
    rating: 4.0,
    reviews: "457",
    stars: "3-star hotel",
    highlights: ["Free cancellation", "Pet-friendly"],
    ctaLabel: "Visit Booking.com",
    sponsored: true,
  },
];

export const RATING_BREAKDOWN = [
  { stars: 5, percent: 52 },
  { stars: 4, percent: 26 },
  { stars: 3, percent: 11 },
  { stars: 2, percent: 5 },
  { stars: 1, percent: 6 },
];

export const FEATURED_REVIEWS: ReviewItem[] = [
  {
    author: "Kuldeep Singh",
    rating: 5,
    quote: "Car cleaning service. Indoor parking. Good respected staff 👍👍👍",
    tag: "Google Review · Verified Guest",
    sentiment: "positive",
  },
  {
    author: "Daxesh Soni",
    rating: 2,
    quote:
      "Also, they denied to take luggage upstairs and said that it's 'self service '!",
    tag: "Google Review · Helpful Guest Note",
    sentiment: "note",
  },
];

export const FAQS = [
  {
    q: "How far is Damodar Dham from Shrinathji Temple?",
    a: "Damodar Dham is located in Rampura, Nathdwara (Rajasthan 313301) — approximately 7 minutes on foot from the Shrinathji Temple pilgrimage site and about 1 km from State Highway 49.",
  },
  {
    q: "What are the room types and nightly tariffs at Damodar Dham?",
    a: "Rooms include Standard / Deluxe A/C Room (~248–250 sq ft) at ₹2,500/night, Suite / 2-Bedroom Suite (~549–550 sq ft) at ₹4,000/night, Family Room (A/C with extra bedding) at ₹5,000/night, and Temple-Board Tariff Listings starting at ₹450/night.",
  },
  {
    q: "Is parking and car cleaning service available?",
    a: "Yes. Verified Google reviews highlight convenient indoor parking and car cleaning service along with respectful staff assistance for drivers and visiting families.",
  },
  {
    q: "Should guests expect bellboy / luggage assistance?",
    a: "Based on guest feedback, luggage handling to upper floors operates on a self-service basis. Families travelling with heavy bags or senior citizens are advised to request lower-floor rooms during booking.",
  },
  {
    q: "What are the top nearby attractions to visit from Damodar Dham?",
    a: "Shrinathji Temple (7 mins), Dwarkadhish Temple (5 mins), Statue of Belief / Vishwas Swaroopam (2 km / 9 mins), Museum Of Grace (9 mins), Pratap Celebrity Wax Museum (8 mins), Kailasha Snow Park (8 mins), Rajsamand Lake (30 mins), and Chetak Samadhi / Maharana Pratap Museum at Haldighati (30–31 mins).",
  },
  {
    q: "Are free cancellation options available?",
    a: "Yes. You can toggle the 'Free cancellation only' filter on this page to focus on flexible booking options across featured partners.",
  },
];
