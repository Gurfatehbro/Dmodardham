"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Bell,
  Building2,
  CalendarDays,
  Car,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  Footprints,
  Landmark,
  Luggage,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Utensils,
  ZoomIn,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { toast } from "sonner";
import {
  FAQS,
  FEATURED_REVIEWS,
  GALLERY_ITEMS,
  GOOGLE_MAPS_URL,
  HOTEL_PHONE_DISPLAY,
  HOTEL_PHONE_HREF,
  HOTEL_WHATSAPP_URL,
  NEARBY_PLACES,
  RATING_BREAKDOWN,
  ROOM_TYPES,
  SIMILAR_HOTELS,
  type GalleryItem,
  type NearbyPlace,
  type RoomId,
} from "@/data/hotel-data";
import { BookingModal } from "./booking-modal";
import { LightboxModal } from "./lightbox-modal";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#gallery", label: "Gallery" },
  { href: "#rooms", label: "Rooms & Rates" },
  { href: "#amenities", label: "Facilities" },
  { href: "#nearby", label: "Nearby Places" },
  { href: "#reviews", label: "Reviews" },
  { href: "#faqs", label: "FAQs" },
];

const GALLERY_CATEGORIES = ["All", "Exterior", "Rooms", "Food & drink", "Heritage"] as const;
const NEARBY_CATEGORIES: Array<"All" | NearbyPlace["category"]> = [
  "All",
  "Temples",
  "Nature & Lakes",
  "Culture & Museums",
  "Family Fun",
];

function BrandCrest() {
  return (
    <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full gradient-saffron border-2 border-gold/60 shadow-gold text-gold-light">
      <svg
        viewBox="0 0 36 36"
        className="h-5 w-5 sm:h-6 sm:w-6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M18 4L21.5 11.5H27L22.5 16L25 25L18 20L11 25L13.5 16L9 11.5H14.5L18 4Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M8 29C11.5 27.5 14.8 27 18 27C21.2 27 24.5 27.5 28 29"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="18" cy="14" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}

export function DamodarDhamSite() {
  const [checkIn, setCheckIn] = useState("2027-01-07");
  const [checkOut, setCheckOut] = useState("2027-01-08");
  const [guests, setGuests] = useState(2);
  const [roomFilter, setRoomFilter] = useState<"all" | RoomId>("all");
  const [freeCancelOnly, setFreeCancelOnly] = useState(false);

  const [galleryTab, setGalleryTab] = useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [nearbyTab, setNearbyTab] = useState<"All" | NearbyPlace["category"]>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const [bookingOpen, setBookingOpen] = useState(false);
  const [modalRoomId, setModalRoomId] = useState<RoomId>("standard");
  const [modalRateId, setModalRateId] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [alertEmail, setAlertEmail] = useState("");
  const [trackingHotel, setTrackingHotel] = useState(false);

  const openBooking = (roomId: RoomId = "standard", rateId?: string) => {
    setModalRoomId(roomId);
    setModalRateId(rateId || `rate-${roomId}`);
    setBookingOpen(true);
  };

  const filteredRooms = useMemo(() => {
    return ROOM_TYPES.filter((room) => {
      if (roomFilter !== "all" && room.id !== roomFilter) return false;
      if (freeCancelOnly && !room.freeCancellation) return false;
      return true;
    });
  }, [roomFilter, freeCancelOnly]);

  const filteredGallery = useMemo(() => {
    if (galleryTab === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === galleryTab);
  }, [galleryTab]);

  const filteredNearby = useMemo(() => {
    if (nearbyTab === "All") return NEARBY_PLACES;
    return NEARBY_PLACES.filter((place) => place.category === nearbyTab);
  }, [nearbyTab]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertEmail.trim() || !alertEmail.includes("@")) {
      toast.error("Please enter a valid email address for price alerts.");
      return;
    }
    setTrackingHotel(true);
    toast.success("Tracking Damodar Dham price changes", {
      description: `Alerts enabled for ${alertEmail} (check-in Thu, 7 Jan – Fri, 8 Jan).`,
    });
    setAlertEmail("");
  };

  const lowestRate = 2500;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-gold/30 overflow-x-clip">
      <a
        href="#book"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to room reservation
      </a>

      {/* Top Royal Utility Strip */}
      <div className="gradient-royal border-b border-gold/30 py-2.5 text-[11px] sm:text-xs text-gold-light">
        <div className="mx-auto max-w-7xl px-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-semibold tracking-wider uppercase">
            <span>Damodar Dham</span>
            <span className="text-gold/50">|</span>
            <span className="font-deva text-xs tracking-normal text-gold">
              जय श्री नाथजी
            </span>
            <span className="hidden sm:inline text-gold/50">·</span>
            <span className="hidden sm:inline text-white/85">
              Rampura, Nathdwara, Rajasthan 313301
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1 text-gold-light font-semibold">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              4.1 (1.9K Reviews)
            </span>
            <a
              href={HOTEL_PHONE_HREF}
              className="inline-flex items-center gap-1 font-semibold text-white hover:text-gold-light transition tabular-nums"
            >
              <Phone className="h-3 w-3 text-gold" /> {HOTEL_PHONE_DISPLAY}
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 hover:text-white transition"
            >
              Google Maps <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 border-b border-gold/25 bg-background/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 min-w-0">
            <BrandCrest />
            <div className="leading-tight min-w-0">
              <span className="block font-display text-base sm:text-lg font-bold tracking-wide text-foreground truncate">
                Damodar Dham
              </span>
              <span className="block text-[11px] font-medium tracking-wider uppercase text-primary truncate">
                Rampura · Nathdwara
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-4 xl:gap-6 text-xs xl:text-sm font-semibold text-foreground/80 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-primary transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openBooking("standard")}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg gradient-saffron px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-gold hover:opacity-95 transition cursor-pointer whitespace-nowrap"
            >
              Reserve Room
            </button>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-gold/40 bg-card text-foreground cursor-pointer active:scale-95 transition-transform"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72 bg-background border-l border-gold/30 p-6">
                <SheetTitle className="font-display text-lg font-bold text-primary border-b border-gold/25 pb-3">
                  Damodar Dham
                </SheetTitle>
                <nav className="flex flex-col gap-3 mt-5">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm font-semibold text-foreground/85 hover:text-primary py-1.5 border-b border-border/50"
                    >
                      {link.label}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openBooking("standard");
                    }}
                    className="mt-4 w-full rounded-lg gradient-saffron py-3 text-sm font-bold text-white shadow-gold cursor-pointer"
                  >
                    Reserve Room · From ₹2,500
                  </button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Full-Bleed Royal Hero Section */}
      <section className="relative min-h-[78vh] sm:min-h-[82vh] flex flex-col justify-center overflow-hidden">
        <Image
          src="/images/damodar-dham-hero-hd.jpg"
          alt="Damodar Dham building facade in Rampura, Nathdwara, Rajasthan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 gradient-veil" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-10 sm:pt-20 sm:pb-16 w-full">
          <div className="mx-auto max-w-3xl text-center text-white animate-hero-enter">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-black/45 px-3.5 py-1.5 backdrop-blur-md mb-4 sm:mb-5">
              <Sparkles className="h-3.5 w-3.5 text-gold shrink-0" />
              <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                Rampura · Nathdwara · Rajasthan 313301
              </span>
            </div>

            <p className="font-deva text-base sm:text-lg text-gold-light/95 mb-2 tracking-wide">
              श्री दामोदर धाम · जय श्री नाथजी
            </p>

            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white drop-shadow-md leading-[1.12]">
              Damodar Dham
              <span className="block text-lg sm:text-2xl md:text-3xl font-semibold text-gold-light mt-2 tracking-wide">
                Nathdwara · Pilgrimage Stay
              </span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-white/88 max-w-2xl mx-auto leading-relaxed">
              In a bustling neighbourhood just <strong className="text-gold-light">7 minutes on foot</strong> from
              Shrinathji Temple, 1 km from State Highway 49, and 2 km from{" "}
              <strong className="text-gold-light">Vishwas Swaroopam (Statue of Belief)</strong>.
            </p>

            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-sm sm:max-w-none mx-auto">
              <button
                type="button"
                onClick={() => openBooking("standard")}
                className="rounded-lg gradient-gold px-7 py-3 text-sm font-bold text-deep shadow-gold hover:brightness-105 active:scale-[0.99] transition cursor-pointer tabular-nums"
              >
                Reserve Your Stay · From ₹{lowestRate.toLocaleString("en-IN")}
              </button>
              <a
                href="#rooms"
                className="rounded-lg border border-gold/60 bg-black/35 backdrop-blur-sm px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition text-center"
              >
                View Room Tariffs
              </a>
            </div>

            {/* Key Stats Strip */}
            <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-2 sm:gap-4 border-t border-gold/30 pt-6 sm:pt-7 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="font-display text-xl sm:text-3xl font-bold text-gold-light tabular-nums">
                  4.1 ★
                </div>
                <div className="text-[10px] sm:text-xs text-white/80 mt-0.5 leading-tight">
                  1,897 Google Reviews
                </div>
              </div>
              <div className="text-center border-x border-gold/25 px-1.5 sm:px-2">
                <div className="font-display text-xl sm:text-3xl font-bold text-gold-light tabular-nums">
                  7 Mins
                </div>
                <div className="text-[10px] sm:text-xs text-white/80 mt-0.5 leading-tight">
                  Walk to Shrinathji Temple
                </div>
              </div>
              <div className="text-center">
                <div className="font-display text-xl sm:text-3xl font-bold text-gold-light tabular-nums">
                  2 km
                </div>
                <div className="text-[10px] sm:text-xs text-white/80 mt-0.5 leading-tight">
                  To Statue of Belief
                </div>
              </div>
            </div>
          </div>

          {/* Floating Glass Booking Widget */}
          <div id="book" className="mt-10 mx-auto max-w-5xl scroll-mt-24">
            <div className="surface-glass rounded-xl p-4 sm:p-5 shadow-2xl border-2 border-gold/45">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                <label className="lg:col-span-3 space-y-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" /> Check-in
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full rounded-lg border border-gold/40 bg-white px-3 py-2.5 text-sm font-medium text-foreground focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="lg:col-span-3 space-y-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" /> Check-out
                  </span>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full rounded-lg border border-gold/40 bg-white px-3 py-2.5 text-sm font-medium text-foreground focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="lg:col-span-2 space-y-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" /> Guests
                  </span>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full rounded-lg border border-gold/40 bg-white px-3 py-2.5 text-sm font-medium text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                  </select>
                </label>

                <label className="lg:col-span-2 space-y-1 text-xs font-bold uppercase tracking-wider text-primary">
                  <span>Room Type</span>
                  <select
                    value={roomFilter === "all" ? "standard" : roomFilter}
                    onChange={(e) => setRoomFilter(e.target.value as RoomId)}
                    className="w-full rounded-lg border border-gold/40 bg-white px-3 py-2.5 text-sm font-medium text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value="standard">Standard Room (₹2,500)</option>
                    <option value="deluxe">Deluxe Room (₹3,000)</option>
                    <option value="super-deluxe">Super Deluxe (₹3,500)</option>
                    <option value="suite">Suite Room (₹4,000)</option>
                    <option value="family">Family Room (₹5,000)</option>
                  </select>
                </label>

                <div className="lg:col-span-2">
                  <button
                    type="button"
                    onClick={() =>
                      openBooking(roomFilter === "all" ? "standard" : roomFilter)
                    }
                    className="w-full rounded-lg gradient-saffron py-2.5 px-4 text-sm font-bold text-white shadow-md hover:opacity-95 transition cursor-pointer"
                  >
                    Reserve Room
                  </button>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gold/25 flex flex-wrap items-center justify-between gap-3 text-xs text-foreground/85">
                <label className="inline-flex items-center gap-2 font-semibold cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={freeCancelOnly}
                    onChange={(e) => setFreeCancelOnly(e.target.checked)}
                    className="h-4 w-4 accent-[var(--primary)] rounded"
                  />
                  Free cancellation only
                </label>
                <div className="flex flex-wrap items-center gap-3 text-[11px] sm:text-xs font-medium text-muted-foreground">
                  <span>5 Categories: <strong className="text-foreground">Standard to Family</strong></span>
                  <span className="hidden sm:inline">·</span>
                  <span className="text-primary font-semibold tabular-nums">Rates: ₹2,500 – ₹5,000 / night</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Banner */}
      <div className="bg-amber-500/10 border-y border-gold/35 py-3">
        <div className="mx-auto max-w-7xl px-4 text-center text-xs font-medium text-foreground/90 flex flex-wrap items-center justify-center gap-2">
          <span className="font-bold text-primary">Room Tariffs:</span>
          <span>
            <strong>Standard ₹2,500</strong> · <strong>Deluxe ₹3,000</strong> · <strong>Super Deluxe ₹3,500</strong> · <strong>Suite ₹4,000</strong> · <strong>Family ₹5,000</strong> / night.
          </span>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-primary underline underline-offset-2 hover:opacity-80"
          >
            View Verified Google Listing
          </a>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="py-14 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4 grid gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Welcome to Nathdwara
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
                Rest Close to the Sacred Grace of Shrinathji
              </h2>
              <div className="mt-3 h-1 w-20 gradient-gold rounded-full" />
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Situated in the bustling neighbourhood of <strong className="text-foreground">Rampura, Nathdwara (Rajasthan 313301)</strong>,
              Damodar Dham is a straightforward, convenient pilgrim hotel just{" "}
              <strong className="text-foreground">7 minutes on foot from Shrinathji Temple</strong> and{" "}
              <strong className="text-foreground">1 km from State Highway 49</strong>. Whether you are visiting
              for darshan, exploring Vishwas Swaroopam (Statue of Belief, 2 km away), or taking a Mewar family
              trip toward Rajsamand Lake and Haldighati, Damodar Dham keeps everything effortlessly accessible.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                "7-min walk to Shrinathji Temple",
                "2 km from Statue of Belief",
                "1 km from State Highway 49",
                "Indoor parking & car cleaning",
                "Respected, helpful staff",
                "Standard, Deluxe, Super Deluxe, Suite & Family",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-medium text-foreground/90"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-primary border border-gold/40">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-gold/35 bg-secondary/50 p-4 text-xs sm:text-sm text-foreground/85 flex items-start gap-3">
              <Luggage className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <p>
                <strong>Helpful Stay Tip:</strong> Past guests praise the indoor parking, car cleaning service, and courteous staff. Please note that carrying luggage upstairs operates on a <em>self-service</em> basis — senior travellers may request a lower-floor room in advance.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#rooms"
                className="rounded-lg gradient-saffron px-6 py-2.5 text-sm font-bold text-white shadow-md hover:opacity-95 transition"
              >
                Explore Rooms & Prices
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-card px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition"
              >
                View on Google Maps <ExternalLink className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/40 aspect-[4/3]">
              <Image
                src="/images/damodar-dham-lobby.jpg"
                alt="Damodar Dham entrance and lift lobby in Nathdwara with Shrinathji portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 surface-glass rounded-xl p-4 sm:p-5 border border-gold/45 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-base sm:text-lg font-bold text-foreground">
                      Rated 4.5 / 5 · Great for Visitors
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Rampura, Nathdwara · Walking distance to Shrinathji & Dwarkadhish Temple
                    </p>
                  </div>
                  <span className="rounded-full gradient-gold px-3 py-1 text-xs font-bold text-deep">
                    SH-49 · 1 km
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="bg-secondary/25 border-y border-gold/30 py-14 sm:py-20 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Photos & Surroundings
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-foreground">
              Damodar Dham & Nathdwara Heritage Gallery
            </h2>
            <div className="mt-3 h-1 w-20 gradient-gold rounded-full mx-auto" />
            <p className="mt-4 text-sm text-muted-foreground">
              Explore rooms, courtyard ambience, vegetarian dining flavours, and nearby Rajsamand heritage sites. Tap any photograph to enlarge.
            </p>

            <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryTab(cat)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition cursor-pointer border ${
                    galleryTab === cat
                      ? "gradient-saffron text-white border-transparent shadow-sm"
                      : "bg-card text-foreground/80 border-gold/35 hover:border-gold"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {filteredGallery.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="surface-card group relative overflow-hidden rounded-xl border border-gold/30 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-gold cursor-pointer text-left aspect-[4/3]"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 right-3 bg-black/55 rounded-full p-2 text-gold backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="h-4 w-4" />
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light">
                    {item.category}
                  </span>
                  <h3 className="font-display text-sm font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-white/75 line-clamp-1 mt-0.5">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Royal Gradient Dining Band */}
      <section className="gradient-royal py-14 sm:py-20 lg:py-24 text-white relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 lg:gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold/45 shadow-2xl aspect-[4/3]">
              <Image
                src="/images/dining-indian.jpg"
                alt="Traditional pure vegetarian Indian meal in Nathdwara"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-2 sm:-right-4 bg-gold text-deep font-display font-bold px-5 py-2.5 rounded-lg shadow-xl border border-white flex items-center gap-2 text-sm">
              <Utensils className="h-4 w-4" />
              Pure Veg · Mewar
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
                Food & Drink Around Damodar Dham
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
                Sattvic Dining & Local Mewari Flavours
              </h2>
              <div className="mt-3 h-1 w-20 gradient-gold rounded-full" />
            </div>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Being in the heart of Nathdwara&apos;s Rampura temple quarter puts you steps away from authentic pure vegetarian thalis, warm morning breakfast, and classic Rajasthani sweets after Shrinathji darshan.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-xl border border-gold/25 bg-black/30 p-4 backdrop-blur-sm">
                <h3 className="font-display text-sm font-bold text-gold-light">
                  Morning Breakfast
                </h3>
                <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                  Poha, kachori, jalebi, and hot masala chai served fresh before morning mangla darshan.
                </p>
              </div>
              <div className="rounded-xl border border-gold/25 bg-black/30 p-4 backdrop-blur-sm">
                <h3 className="font-display text-sm font-bold text-gold-light">
                  Rajasthani Thali
                </h3>
                <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                  Wholesome pure vegetarian dal baati, seasonal sabzi, chapati, kadhi, and steamed rice.
                </p>
              </div>
              <div className="rounded-xl border border-gold/25 bg-black/30 p-4 backdrop-blur-sm">
                <h3 className="font-display text-sm font-bold text-gold-light">
                  Temple Prasad
                </h3>
                <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                  Walk 7 minutes to Shrinathji bazaar for iconic thaur, mathri, and traditional temple sweets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rooms & Partner Rate Comparison */}
      <section id="rooms" className="bg-secondary/40 py-14 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Room Categories · Nightly Tariffs
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-foreground">
              Rooms & Tariffs
            </h2>
            <div className="mt-3 h-1 w-20 gradient-gold rounded-full mx-auto" />

            <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
              {(
                [
                  { id: "all", label: "All Rooms (5)" },
                  { id: "standard", label: "Standard · ₹2,500" },
                  { id: "deluxe", label: "Deluxe · ₹3,000" },
                  { id: "super-deluxe", label: "Super Deluxe · ₹3,500" },
                  { id: "suite", label: "Suite · ₹4,000" },
                  { id: "family", label: "Family · ₹5,000" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setRoomFilter(tab.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 sm:px-5 py-2 text-xs font-bold border transition cursor-pointer tabular-nums ${
                    roomFilter === tab.id
                      ? "gradient-saffron text-white border-transparent shadow-sm"
                      : "bg-card text-foreground/85 border-gold/35 hover:border-gold"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Room Cards */}
          <div
            className={`mt-8 sm:mt-12 grid gap-6 sm:gap-8 mx-auto ${
              filteredRooms.length === 1
                ? "max-w-xl"
                : filteredRooms.length === 2
                  ? "md:grid-cols-2 max-w-5xl"
                  : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {filteredRooms.map((room) => (
              <article
                key={room.id}
                className="surface-card rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="relative h-56 sm:h-60 w-full">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-deep/85 backdrop-blur-sm border border-gold/50 px-3 py-1 text-[11px] font-bold text-gold-light">
                    {room.subtitle}
                  </span>
                  <div className="absolute bottom-4 right-4 surface-glass px-3.5 py-1.5 rounded-lg border border-gold/45 text-right">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-primary">
                      From
                    </div>
                    <div className="font-display text-lg font-bold text-foreground leading-none">
                      ₹{room.basePrice.toLocaleString("en-IN")}
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-foreground">
                        {room.name}
                      </h3>
                      <p className="text-xs font-semibold text-primary mt-0.5">
                        {room.guestsLabel}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full shrink-0">
                      Free cancel option
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {room.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {room.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="rounded-md bg-secondary/80 border border-gold/25 px-2.5 py-1 text-[11px] font-semibold text-foreground/85"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/60 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Available Rates (per night)
                    </p>
                    {room.rates
                      .filter((r) => !freeCancelOnly || r.freeCancellation)
                      .map((r) => (
                        <div
                          key={r.id}
                          className="flex items-center justify-between text-xs rounded-lg bg-background/80 border border-border/70 px-3 py-2"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="font-semibold text-foreground truncate">
                              {r.provider}
                            </span>
                            {r.badge && (
                              <span className="text-[10px] font-bold bg-gold/25 text-primary px-1.5 py-0.5 rounded">
                                {r.badge}
                              </span>
                            )}
                          </div>
                          <span className="font-display font-bold text-sm text-primary shrink-0">
                            ₹{r.price.toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => openBooking(room.id)}
                    className="mt-6 w-full rounded-lg gradient-saffron py-3 text-sm font-bold text-white shadow-md hover:opacity-95 transition cursor-pointer"
                  >
                    Reserve {room.name}
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Complete Room Tariff Table + Track This Hotel */}
          <div className="mt-10 sm:mt-12 grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8 surface-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gold/25">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-primary">
                    Single Tariff Schedule
                  </p>
                  <h3 className="font-display text-xl font-bold text-foreground mt-0.5">
                    Room Tariff Overview
                  </h3>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  Indicative nightly rate (single price)
                </span>
              </div>

              <div className="mt-3 overflow-x-auto -mx-2 px-2">
                <table className="w-full min-w-[560px] text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-border/80 text-[11px] uppercase tracking-wider text-muted-foreground">
                      <th className="py-2.5 pr-3 font-bold">Option / Category</th>
                      <th className="py-2.5 px-2 font-bold">Size & Layout</th>
                      <th className="py-2.5 px-2 font-bold">Occupancy / Notes</th>
                      <th className="py-2.5 px-2 font-bold text-right">Rate / Night</th>
                      <th className="py-2.5 pl-3 font-bold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {filteredRooms.map((room) => (
                      <tr key={room.id} className="hover:bg-secondary/35 transition-colors">
                        <td className="py-3 pr-3 font-semibold text-foreground whitespace-nowrap">
                          {room.name}
                        </td>
                        <td className="py-3 px-2 text-xs text-muted-foreground">
                          {room.layoutNote}
                        </td>
                        <td className="py-3 px-2 text-xs text-foreground/85">
                          {room.guestsLabel}
                        </td>
                        <td className="py-3 px-2 text-right font-display text-base font-bold text-primary whitespace-nowrap tabular-nums">
                          ₹{room.basePrice.toLocaleString("en-IN")}
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <button
                            type="button"
                            onClick={() => openBooking(room.id)}
                            className="rounded-lg border border-gold/60 bg-secondary/70 hover:bg-primary hover:text-white px-3 py-1.5 text-xs font-bold text-foreground transition cursor-pointer whitespace-nowrap"
                          >
                            Select
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Track This Hotel Card */}
            <div className="lg:col-span-4 gradient-royal rounded-2xl p-6 text-white border border-gold/40 shadow-xl flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-gold text-deep shadow-gold">
                  <Bell className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-gold-light">
                  Track This Hotel
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Get emails about price changes for Damodar Dham on your preferred Nathdwara pilgrimage dates.
                </p>
              </div>

              <form onSubmit={handleTrackSubmit} className="mt-5 space-y-3">
                <input
                  type="email"
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full rounded-lg border border-gold/40 bg-black/35 px-3.5 py-2.5 text-sm text-white placeholder:text-white/55 focus:border-gold focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-lg gradient-gold py-2.5 text-sm font-bold text-deep hover:brightness-105 transition cursor-pointer flex items-center justify-center gap-2"
                >
                  {trackingHotel ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Price Alerts Active
                    </>
                  ) : (
                    "Get Price Change Emails"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Guest Convenience / Facilities */}
      <section id="amenities" className="py-14 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Guest Convenience
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              Thoughtful Facilities for Every Yatri
            </h2>
            <div className="mt-3 h-1 w-20 gradient-gold rounded-full mx-auto" />
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Car,
                title: "Indoor Parking",
                desc: "Protected indoor parking space praised by families arriving by private car or SUV.",
              },
              {
                icon: Sparkles,
                title: "Car Cleaning Service",
                desc: "Convenient on-site car cleaning service appreciated in verified Google guest reviews.",
              },
              {
                icon: Footprints,
                title: "7 Min Temple Walk",
                desc: "Easy walking access from Rampura straight to the Shrinathji Temple pilgrimage site.",
              },
              {
                icon: Users,
                title: "Respected Staff",
                desc: "Courteous and respectful front desk team assisting pilgrims visiting Nathdwara.",
              },
              {
                icon: Compass,
                title: "1 km from SH-49",
                desc: "Direct connectivity off State Highway 49 for smooth arrivals from Udaipur or Rajsamand.",
              },
              {
                icon: Landmark,
                title: "2 km to Statue of Belief",
                desc: "Quick 9-minute ride to Vishwas Swaroopam, the iconic landmark overlooking Nathdwara.",
              },
              {
                icon: ShieldCheck,
                title: "Free Cancellation",
                desc: "Flexible free cancellation rates available across featured booking partner options.",
              },
              {
                icon: Luggage,
                title: "Self-Service Luggage",
                desc: "Transparently note that upstairs luggage handling is self-service; request lower floors early.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="surface-card rounded-xl p-6 transition-all duration-300 hover:border-gold hover:shadow-lg group"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg gradient-saffron text-white shadow-md group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nearby Places & Pilgrimage Guide (All 15 Places!) */}
      <section
        id="nearby"
        className="bg-secondary/30 border-y border-gold/30 py-14 sm:py-20 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              4.5 ★ Great for Visitors
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-foreground">
              Nearby Temples & Nathdwara Attractions
            </h2>
            <div className="mt-3 h-1 w-20 gradient-gold rounded-full mx-auto" />
            <p className="mt-4 text-sm text-muted-foreground">
              Explore all 15 revered temples, heritage museums, lakes, and family attractions around Damodar Dham.
            </p>

            <div className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
              {NEARBY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNearbyTab(cat)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold border transition cursor-pointer ${
                    nearbyTab === cat
                      ? "gradient-saffron text-white border-transparent shadow-sm"
                      : "bg-card text-foreground/85 border-gold/35 hover:border-gold"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filteredNearby.map((place) => (
              <div
                key={place.name}
                className="surface-card rounded-xl overflow-hidden flex flex-col hover:border-gold transition-all"
              >
                {place.image && (
                  <div className="relative h-44 w-full">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-deep/85 border border-gold/40 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-light">
                      {place.category}
                    </span>
                    <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-foreground flex items-center gap-1 shadow">
                      <Clock className="h-3 w-3 text-primary" /> {place.travelTime}
                    </span>
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {!place.image && (
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="rounded-full bg-secondary border border-gold/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                          {place.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-primary">
                          <Clock className="h-3 w-3" /> {place.travelTime}
                        </span>
                      </div>
                    )}
                    <h3 className="font-display text-base font-bold text-foreground leading-snug">
                      {place.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {place.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-foreground">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      {place.rating}
                      <span className="font-normal text-muted-foreground">
                        ({place.reviews})
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold text-primary">
                      {place.travelTime} away
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Royal Gradient Google Review Summary */}
      <section id="reviews" className="gradient-royal py-14 sm:py-20 lg:py-24 text-white scroll-mt-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
              Google Review Summary
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Rated 4.1★ by 1,897 Guests
            </h2>
            <div className="mt-3 h-1 w-20 gradient-gold rounded-full mx-auto" />
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start max-w-5xl mx-auto">
            {/* Rating Breakdown */}
            <div className="lg:col-span-5 rounded-2xl border border-gold/30 bg-black/30 backdrop-blur-sm p-6 space-y-5">
              <div className="flex items-center gap-4 border-b border-gold/20 pb-5">
                <div className="font-display text-5xl font-bold text-gold-light">
                  4.1
                </div>
                <div>
                  <div className="flex items-center gap-1 text-gold">
                    {[1, 2, 3, 4].map((n) => (
                      <Star key={n} className="h-5 w-5 fill-gold text-gold" />
                    ))}
                    <Star className="h-5 w-5 text-gold/50" />
                  </div>
                  <p className="text-xs text-white/75 mt-1">
                    Based on 1,897 verified Google reviews
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {RATING_BREAKDOWN.map((row) => (
                  <div key={row.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-12 font-semibold text-white/85">
                      {row.stars} star
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full gradient-gold"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-9 text-right text-white/70">
                      {row.percent}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Quoted Reviews */}
            <div className="lg:col-span-7 grid gap-5">
              {FEATURED_REVIEWS.map((rev) => (
                <article
                  key={rev.author}
                  className="rounded-2xl border border-gold/30 bg-black/30 backdrop-blur-sm p-6 relative"
                >
                  <Quote className="h-8 w-8 text-gold/30 absolute top-5 right-5" />
                  <div className="flex items-center gap-1 text-gold mb-3">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-4 w-4 ${
                          idx < rev.rating
                            ? "fill-gold text-gold"
                            : "text-white/25"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="font-serif italic text-lg sm:text-xl text-white/95 leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-sm text-gold-light">
                        {rev.author}
                      </p>
                      <p className="text-[11px] text-white/65">{rev.tag}</p>
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                        rev.sentiment === "positive"
                          ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                          : "bg-amber-500/20 text-amber-200 border border-amber-400/30"
                      }`}
                    >
                      {rev.sentiment === "positive" ? "Highlight" : "Service Note"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Similar Hotels in Nathdwara */}
      <section className="py-14 sm:py-20 lg:py-24 bg-secondary/20 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Sponsored · Compare Nearby Stays
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              Similar Hotels in Nathdwara
            </h2>
            <div className="mt-3 h-1 w-20 gradient-gold rounded-full mx-auto" />
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SIMILAR_HOTELS.map((hotel) => (
              <div
                key={hotel.name}
                className="surface-card rounded-xl p-5 flex flex-col justify-between hover:border-gold transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                      <Building2 className="h-3.5 w-3.5 text-primary" />
                      <span>{hotel.stars || "Hotel"}</span>
                      {hotel.sponsored && <span>· Sponsored</span>}
                    </div>
                    <span className="font-display text-lg font-bold text-primary shrink-0">
                      ₹{hotel.price.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-foreground leading-snug">
                    {hotel.name}
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-bold text-foreground">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      {hotel.rating}/5
                    </span>
                    <span className="text-muted-foreground">({hotel.reviews})</span>
                    <span className="text-muted-foreground">· {hotel.provider}</span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {hotel.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md bg-secondary/80 border border-gold/25 px-2 py-0.5 text-[11px] font-medium text-foreground/85"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 pt-3 border-t border-border/60 inline-flex items-center justify-between text-xs font-bold text-primary hover:opacity-80"
                >
                  <span>{hotel.ctaLabel}</span>
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faqs" className="py-14 sm:py-20 lg:py-24 scroll-mt-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
              Visitor Information & FAQ
            </h2>
            <div className="mt-3 h-1 w-20 gradient-gold rounded-full mx-auto" />
          </div>

          <Accordion type="single" collapsible className="mt-10 space-y-3">
            {FAQS.map((faq, idx) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${idx}`}
                className="surface-card rounded-xl border border-gold/35 px-5 data-[state=open]:border-gold"
              >
                <AccordionTrigger className="font-display text-sm sm:text-base font-bold text-foreground text-left hover:no-underline py-4">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Location & Reservation Section */}
      <section
        id="contact"
        className="bg-secondary/35 border-t border-gold/30 py-14 sm:py-20 lg:py-24 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-4 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
                Location & Reservations
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-foreground">
                Plan Your Visit to Damodar Dham
              </h2>
              <div className="mt-3 h-1 w-20 gradient-gold rounded-full" />
            </div>

            <div className="space-y-3 text-sm">
              <div className="surface-card rounded-xl p-4 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-foreground">Address</p>
                  <p className="text-muted-foreground">
                    Damodar Dham, Rampura, Nathdwara, Rajasthan 313301
                  </p>
                </div>
              </div>

              <div className="surface-card rounded-xl p-4 flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-foreground">Call / WhatsApp for Booking</p>
                  <div className="mt-0.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <a
                      href={HOTEL_PHONE_HREF}
                      className="font-semibold text-primary hover:underline tabular-nums"
                    >
                      {HOTEL_PHONE_DISPLAY}
                    </a>
                    <a
                      href={HOTEL_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="surface-card rounded-xl p-4 flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-foreground">Featured Stay Dates</p>
                  <p className="text-muted-foreground">
                    Check-in: Thu, 7 Jan · Check-out: Fri, 8 Jan · Free cancellation options available
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={HOTEL_PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-lg gradient-saffron px-6 py-3 text-sm font-bold text-white shadow-md hover:opacity-95 transition tabular-nums"
              >
                <Phone className="h-4 w-4" /> Call {HOTEL_PHONE_DISPLAY}
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-card px-5 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition"
              >
                Google Maps <ExternalLink className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="surface-card rounded-2xl p-6 sm:p-8 border-2 border-gold/40 space-y-5">
              <div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Online Room Reservation
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Open the interactive booking window to view all 5 room categories with live stay calculation.
                </p>
              </div>
              <ul className="space-y-2.5 text-sm text-foreground/85">
                {[
                  "Standard Room — ₹2,500 / night",
                  "Deluxe Room — ₹3,000 / night",
                  "Super Deluxe — ₹3,500 / night",
                  "Suite Room — ₹4,000 / night",
                  "Family Room — ₹5,000 / night",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-1" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openBooking("standard")}
                className="w-full rounded-lg gradient-saffron py-3.5 text-sm font-bold text-white shadow-gold hover:opacity-95 transition cursor-pointer"
              >
                Open Reservation Window
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Royal Footer */}
      <footer className="gradient-royal text-white border-t border-gold/30 pt-14 sm:pt-16 pb-28 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandCrest />
              <div>
                <span className="block font-display text-lg font-bold text-gold-light">
                  Damodar Dham
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-white/70">
                  Rampura · Nathdwara, Rajasthan 313301
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm">
              Rated 4.1★ across 1,897 Google reviews. Convenient accommodation just 7 minutes on foot from Shrinathji Temple, 1 km from SH-49, and 2 km from Vishwas Swaroopam (Statue of Belief).
            </p>
            <p className="font-deva text-sm text-gold">जय श्री नाथजी · श्री दामोदर धाम</p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold text-gold-light uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-gold-light transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold text-gold-light uppercase tracking-wider">
              Visitor Details
            </h4>
            <ul className="space-y-2 text-xs text-white/75">
              <li>Rampura, Nathdwara, Rajasthan 313301</li>
              <li>
                <a
                  href={HOTEL_PHONE_HREF}
                  className="inline-flex items-center gap-1.5 font-semibold text-gold-light hover:underline tabular-nums"
                >
                  <Phone className="h-3.5 w-3.5" /> {HOTEL_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={HOTEL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-300 hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> WhatsApp Booking Desk
                </a>
              </li>
              <li>Shrinathji Temple: 7 mins on foot</li>
              <li>Statue of Belief: 2 km (9 mins)</li>
              <li>State Highway 49: 1 km</li>
              <li>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-gold-light hover:underline"
                >
                  Open Google Maps Listing <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 mt-12 pt-6 border-t border-gold/20 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/60">
          <span>© 2026 Damodar Dham · Rampura, Nathdwara.</span>
          <span className="tracking-widest uppercase text-gold/80">
            Peaceful Pilgrimage Stay
          </span>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Booking Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 sm:hidden border-t border-gold/35 bg-background/95 backdrop-blur-md px-4 pt-2.5 pb-safe shadow-[0_-8px_24px_rgba(0,0,0,0.12)]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Best rate / night
            </div>
            <div className="font-display text-lg font-bold text-primary leading-tight tabular-nums">
              ₹{lowestRate.toLocaleString("en-IN")}
              <span className="text-[11px] font-sans font-normal text-muted-foreground"> + tax</span>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={HOTEL_PHONE_HREF}
              aria-label={`Call Damodar Dham at ${HOTEL_PHONE_DISPLAY}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gold/50 bg-card text-primary active:scale-95 transition-transform"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Damodar Dham on Google Maps"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-gold/50 bg-card text-primary active:scale-95 transition-transform"
            >
              <MapPin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => openBooking("standard")}
              className="h-11 rounded-lg gradient-saffron px-5 text-sm font-bold text-white shadow-gold active:scale-[0.98] transition cursor-pointer"
            >
              Reserve Now
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Floating Quick Action Pill */}
      <div className="hidden sm:flex fixed bottom-5 right-5 z-30 items-center gap-2">
        <a
          href={HOTEL_PHONE_HREF}
          className="inline-flex items-center gap-1.5 rounded-full bg-deep/95 text-gold-light border border-gold/50 px-4 py-2.5 text-xs font-bold shadow-xl hover:bg-black transition tabular-nums"
        >
          <Phone className="h-3.5 w-3.5" /> {HOTEL_PHONE_DISPLAY}
        </a>
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-deep/95 text-gold-light border border-gold/50 px-4 py-2.5 text-xs font-bold shadow-xl hover:bg-black transition"
        >
          <MapPin className="h-3.5 w-3.5" /> Maps
        </a>
        <button
          type="button"
          onClick={() => openBooking("standard")}
          className="inline-flex items-center gap-1.5 rounded-full gradient-saffron text-white border border-gold/40 px-4 py-2.5 text-xs font-bold shadow-xl hover:opacity-95 transition cursor-pointer tabular-nums"
        >
          Book · ₹{lowestRate.toLocaleString("en-IN")}+
        </button>
      </div>

      {/* Interactive Modals */}
      <BookingModal
        open={bookingOpen}
        onOpenChange={setBookingOpen}
        initialCheckIn={checkIn}
        initialCheckOut={checkOut}
        initialGuests={guests}
        initialRoomId={modalRoomId}
        initialRateId={modalRateId}
        freeCancelOnly={freeCancelOnly}
      />
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
