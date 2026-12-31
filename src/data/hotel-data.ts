export const GOOGLE_MAPS_URL = "https://share.google/cEWQzKAGwgxkMvcsX";
export const HOTEL_PHONE_DISPLAY = "+91 63759 39742";
export const HOTEL_PHONE_HREF = "tel:+916375939742";
export const HOTEL_WHATSAPP_URL = "https://wa.me/916375939742";

export type RoomId =
  | "standard"
  | "deluxe"
  | "super-deluxe"
  | "suite"
  | "family";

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
    id: "standard",
    name: "Standard Room",
    subtitle: "Comfortable Stay · 2 Guests",
    description:
      "Well-appointed air-conditioned double room with warm wooden interiors, crisp linens, attached washroom, and a 7-minute walk to Shrinathji Temple.",
    layoutNote: "Double bed, attached bath, A/C, TV",
    image: "/images/standard-room.jpg",
    guests: 2,
    guestsLabel: "Up to 2 adults",
    cooling: "AC",
    basePrice: 2500,
    taxEstimate: 300,
    freeCancellation: true,
    amenities: [
      "Double Bed",
      "Air Conditioned (A/C)",
      "Attached Bath & TV",
      "Indoor Parking Access",
      "7 Min Walk to Temple",
    ],
    rates: [
      {
        id: "rate-standard",
        roomId: "standard",
        provider: "Damodar Dham · Direct Tariff",
        price: 2500,
        roomLabel: "Standard Room",
        guests: "Up to 2 adults",
        cooling: "AC",
        layout: "Double bed, attached bath, A/C, TV",
        featured: true,
        freeCancellation: true,
        badge: "Best Value",
      },
    ],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    subtitle: "Upgraded Comfort · 2–3 Guests",
    description:
      "Spacious deluxe room featuring modern fluted wall accents, plush bedding, warm lighting, and lift access — ideal for couples and small families.",
    layoutNote: "Queen bed, attached bath, A/C, TV",
    image: "/images/g3.jpg",
    guests: 3,
    guestsLabel: "Up to 2–3 adults",
    cooling: "AC",
    basePrice: 3000,
    taxEstimate: 360,
    freeCancellation: true,
    amenities: [
      "Queen Bed",
      "Air Conditioned (A/C)",
      "Modern Attached Bath",
      "Elevator / Lift Access",
      "Free Cancellation Option",
    ],
    rates: [
      {
        id: "rate-deluxe",
        roomId: "deluxe",
        provider: "Damodar Dham · Direct Tariff",
        price: 3000,
        roomLabel: "Deluxe Room",
        guests: "Up to 2–3 adults",
        cooling: "AC",
        layout: "Queen bed, attached bath, A/C, TV",
        featured: true,
        freeCancellation: true,
        badge: "Popular",
      },
    ],
  },
  {
    id: "super-deluxe",
    name: "Super Deluxe",
    subtitle: "Daylit Seating Area · 2–3 Guests",
    description:
      "Bright, generous Super Deluxe room with plush sofa seating, writing desk, full-length drapes, and peaceful comfort after morning mangla darshan.",
    layoutNote: "Queen bed + sofa seating, A/C, TV",
    image: "/images/deluxe-room.jpg",
    guests: 3,
    guestsLabel: "Up to 2–3 adults",
    cooling: "AC",
    basePrice: 3500,
    taxEstimate: 420,
    freeCancellation: true,
    amenities: [
      "Queen Bed + Sofa",
      "Natural Daylight Window",
      "Air Conditioned (A/C)",
      "Work Desk & Seating",
      "Indoor Parking Included",
    ],
    rates: [
      {
        id: "rate-super-deluxe",
        roomId: "super-deluxe",
        provider: "Damodar Dham · Direct Tariff",
        price: 3500,
        roomLabel: "Super Deluxe",
        guests: "Up to 2–3 adults",
        cooling: "AC",
        layout: "Queen bed + sofa seating, A/C, TV",
        featured: true,
        freeCancellation: true,
        badge: "Super Deluxe",
      },
    ],
  },
  {
    id: "suite",
    name: "Suite Room",
    subtitle: "Spacious Lounge Suite · 3–4 Guests",
    description:
      "Refined Suite Room offering extra lounge chairs, study desk, generous floor space, and elevated comfort for relaxed Nathdwara pilgrimage stays.",
    layoutNote: "Large suite with lounge seating, A/C",
    image: "/images/suite-warm.jpg",
    guests: 4,
    guestsLabel: "Up to 3–4 adults",
    cooling: "AC",
    basePrice: 4000,
    taxEstimate: 480,
    freeCancellation: true,
    amenities: [
      "Spacious Suite Layout",
      "Lounge Chairs & Desk",
      "Air Conditioned (A/C)",
      "Attached Modern Bath",
      "Free Cancellation Option",
    ],
    rates: [
      {
        id: "rate-suite",
        roomId: "suite",
        provider: "Damodar Dham · Direct Tariff",
        price: 4000,
        roomLabel: "Suite Room",
        guests: "Up to 3–4 adults",
        cooling: "AC",
        layout: "Large suite with lounge seating, A/C",
        featured: true,
        freeCancellation: true,
        badge: "Suite",
      },
    ],
  },
  {
    id: "family",
    name: "Family Room",
    subtitle: "Two Double Beds · 4–5 Guests",
    description:
      "Generous A/C Family Room equipped with two queen/double beds designed for families and pilgrim groups traveling together with children or elders.",
    layoutNote: "2 double beds, family A/C setup, bath",
    image: "/images/family-room.jpg",
    guests: 5,
    guestsLabel: "Up to 4–5 adults",
    cooling: "AC",
    basePrice: 5000,
    taxEstimate: 600,
    freeCancellation: true,
    amenities: [
      "2 Double Beds",
      "Ideal for Families & Kids",
      "Air Conditioned (A/C)",
      "Indoor Parking Access",
      "7 Min Walk to Temple",
    ],
    rates: [
      {
        id: "rate-family",
        roomId: "family",
        provider: "Damodar Dham · Direct Tariff",
        price: 5000,
        roomLabel: "Family Room",
        guests: "Up to 4–5 adults",
        cooling: "AC",
        layout: "2 double beds, family A/C setup, bath",
        featured: true,
        freeCancellation: true,
        badge: "Family Choice",
      },
    ],
  },
];

export const ALL_PARTNER_RATES: PartnerRate[] = ROOM_TYPES.map((room) => room.rates[0]);

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/damodar-dham-hero.jpg",
    title: "Damodar Dham Exterior",
    caption: "Authentic view of Shri Damodar Dham's white & terracotta arched facade in Nathdwara",
    category: "Exterior",
  },
  {
    src: "/images/damodar-dham-lobby.jpg",
    title: "Damodar Dham Lift Lobby",
    caption: "Warm illuminated entrance lobby featuring Shrinathji portrait and lift access",
    category: "Exterior",
  },
  {
    src: "/images/standard-room.jpg",
    title: "Standard Room",
    caption: "Warm wooden finish and serene lighting for restful pilgrimage nights (₹2,500/night)",
    category: "Rooms",
  },
  {
    src: "/images/g3.jpg",
    title: "Deluxe Room",
    caption: "Clean modern interiors designed for pilgrims returning from evening aarti (₹3,000/night)",
    category: "Rooms",
  },
  {
    src: "/images/deluxe-room.jpg",
    title: "Super Deluxe Room",
    caption: "Crisp bedding, sofa seating, and airy natural light before morning darshan (₹3,500/night)",
    category: "Rooms",
  },
  {
    src: "/images/suite-warm.jpg",
    title: "Suite Room",
    caption: "Generous suite layout with lounge chairs and desk space (₹4,000/night)",
    category: "Rooms",
  },
  {
    src: "/images/family-room.jpg",
    title: "Family Room",
    caption: "Two spacious double beds ideal for families visiting Nathdwara together (₹5,000/night)",
    category: "Rooms",
  },
  {
    src: "/images/dining-indian.jpg",
    title: "Pure Vegetarian Mewari Flavours",
    caption: "Warm sattvic Indian curries & rice served across Nathdwara dining halls",
    category: "Food & drink",
  },
  {
    src: "/images/rajsamand-lake.jpg",
    title: "Rajsamand Lake Pavilions",
    caption: "Historic 17th-century carved marble ghats — 30 mins from Damodar Dham",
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
    a: "Damodar Dham offers 5 clean room categories: Standard Room (₹2,500/night), Deluxe Room (₹3,000/night), Super Deluxe (₹3,500/night), Suite Room (₹4,000/night), and Family Room (₹5,000/night).",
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
