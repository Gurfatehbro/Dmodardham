"use client";

import React, { useMemo, useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import {
  ALL_PARTNER_RATES,
  GOOGLE_MAPS_URL,
  HOTEL_PHONE_DISPLAY,
  HOTEL_PHONE_HREF,
  HOTEL_WHATSAPP_URL,
  ROOM_TYPES,
  type RoomId,
} from "@/data/hotel-data";

interface BookingModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialCheckIn: string;
  initialCheckOut: string;
  initialGuests: number;
  initialRoomId: RoomId;
  initialRateId?: string;
  freeCancelOnly: boolean;
}

const DEFAULT_RATE_BY_ROOM: Record<RoomId, string> = {
  standard: "rate-standard",
  deluxe: "rate-deluxe",
  "super-deluxe": "rate-super-deluxe",
  suite: "rate-suite",
  family: "rate-family",
};

export function BookingModal({
  open,
  onOpenChange,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  initialRoomId,
  initialRateId,
  freeCancelOnly,
}: BookingModalProps) {
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [selectedRateId, setSelectedRateId] = useState<string>(
    initialRateId || DEFAULT_RATE_BY_ROOM[initialRoomId] || "rate-standard"
  );
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setCheckIn(initialCheckIn);
      setCheckOut(initialCheckOut);
      setGuests(initialGuests);
      setSelectedRateId(
        initialRateId || DEFAULT_RATE_BY_ROOM[initialRoomId] || "rate-standard"
      );
      setSubmittedRef(null);
    }
  }, [
    open,
    initialCheckIn,
    initialCheckOut,
    initialGuests,
    initialRoomId,
    initialRateId,
  ]);

  const availableRates = useMemo(() => {
    return freeCancelOnly
      ? ALL_PARTNER_RATES.filter((r) => r.freeCancellation)
      : ALL_PARTNER_RATES;
  }, [freeCancelOnly]);

  const activeRate = useMemo(() => {
    return (
      availableRates.find((r) => r.id === selectedRateId) ||
      availableRates[0] ||
      ALL_PARTNER_RATES[0]
    );
  }, [availableRates, selectedRateId]);

  const roomMeta = useMemo(() => {
    return (
      ROOM_TYPES.find((r) => r.id === activeRate.roomId) || ROOM_TYPES[0]
    );
  }, [activeRate]);

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
    const diff = Math.round(
      (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
    );
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const roomSubtotal = activeRate.price * nights;
  const estTaxes = Math.round(roomSubtotal * 0.12);
  const grandTotal = roomSubtotal + estTaxes;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) {
      toast.error("Please enter your full name and phone number.");
      return;
    }
    const ref = `DD-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(ref);
    toast.success(`Reservation inquiry created (${ref})`, {
      description: `${roomMeta.name} via ${activeRate.provider} · ₹${grandTotal.toLocaleString("en-IN")} est. total`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-1rem)] sm:w-full max-w-3xl max-h-[90dvh] overflow-y-auto bg-card border-2 border-gold/40 p-0 rounded-2xl">
        <div className="gradient-royal px-4 sm:px-6 py-4 sm:py-5 text-white border-b border-gold/30">
          <DialogHeader>
            <DialogTitle className="font-display text-lg sm:text-2xl text-gold-light tracking-wide pr-6">
              Damodar Dham · Room Reservation & Tariff
            </DialogTitle>
            <DialogDescription className="text-white/80 text-xs sm:text-sm flex items-center gap-2 pt-1">
              <MapPin className="h-3.5 w-3.5 text-gold shrink-0" />
              Rampura, Nathdwara, Rajasthan 313301 · 7 mins walk to Shrinathji Temple
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="p-4 sm:p-6">
          {submittedRef ? (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full gradient-saffron text-white shadow-gold">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Stay Inquiry Saved
              </h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                Thank you, <span className="font-semibold text-foreground">{guestName}</span>. Your reference is{" "}
                <span className="font-mono font-bold text-primary">{submittedRef}</span>.
              </p>

              <div className="mx-auto max-w-md rounded-xl border border-gold/40 bg-secondary/40 p-4 text-left text-sm space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Selected Option</span>
                  <span className="font-semibold">{roomMeta.name} ({activeRate.provider})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dates</span>
                  <span className="font-semibold">{checkIn} → {checkOut} ({nights} {nights === 1 ? "night" : "nights"})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Guests</span>
                  <span className="font-semibold">{guests} {guests === 1 ? "Guest" : "Guests"}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-gold/30 font-bold text-primary">
                  <span>Estimated Total (incl. 12% GST)</span>
                  <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-foreground/90 max-w-md mx-auto">
                Note: This demo portal records your inquiry summary locally. Use Google Maps below to contact the property directly or book via {activeRate.provider}.
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={HOTEL_PHONE_HREF}
                  className="inline-flex items-center gap-2 rounded-lg gradient-saffron px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:opacity-95 transition tabular-nums"
                >
                  <Phone className="h-4 w-4" /> Call {HOTEL_PHONE_DISPLAY}
                </a>
                <a
                  href={HOTEL_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-emerald-800 transition"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition"
                >
                  Google Maps <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="rounded-lg border border-gold/50 bg-background px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary transition cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-12">
              <div className="md:col-span-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="space-y-1 text-xs font-semibold text-foreground/80">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5 text-primary" /> Check-in
                    </span>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-none"
                      required
                    />
                  </label>
                  <label className="space-y-1 text-xs font-semibold text-foreground/80">
                    <span className="flex items-center gap-1">
                      <CalendarDays className="h-3.5 w-3.5 text-primary" /> Check-out
                    </span>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-none"
                      required
                    />
                  </label>
                  <label className="space-y-1 text-xs font-semibold text-foreground/80">
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-primary" /> Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-none"
                    >
                      <option value={1}>1 Guest</option>
                      <option value={2}>2 Guests</option>
                      <option value={3}>3 Guests</option>
                      <option value={4}>4 Guests (Family)</option>
                    </select>
                  </label>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Select Room Category & Tariff
                    </span>
                    {freeCancelOnly && (
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                        Free cancellation filter active
                      </span>
                    )}
                  </div>
                  <div className="space-y-2">
                    {availableRates.map((rate) => {
                      const active = rate.id === activeRate.id;
                      return (
                        <button
                          key={rate.id}
                          type="button"
                          onClick={() => setSelectedRateId(rate.id)}
                          className={`w-full flex items-center justify-between rounded-xl border p-3 text-left transition cursor-pointer ${
                            active
                              ? "border-gold bg-secondary/70 shadow-sm ring-1 ring-gold/50"
                              : "border-border bg-background hover:border-gold/50"
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-semibold text-sm text-foreground">
                                {rate.provider}
                              </span>
                              {rate.badge && (
                                <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-gold/25 text-primary border border-gold/40">
                                  {rate.badge}
                                </span>
                              )}
                              {rate.sponsored && (
                                <span className="text-[10px] text-muted-foreground">
                                  Sponsored
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {rate.layout} · {rate.guests} · {rate.cooling}
                            </p>
                          </div>
                          <div className="text-right shrink-0 pl-3">
                            <div className="font-display font-bold text-base text-primary">
                              ₹{rate.price.toLocaleString("en-IN")}
                            </div>
                            <div className="text-[10px] text-muted-foreground">per night</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <label className="space-y-1 text-xs font-semibold text-foreground/80">
                    Full Name *
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="e.g. Rajesh Sharma"
                      autoComplete="name"
                      className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-base sm:text-sm text-foreground focus:border-gold focus:outline-none"
                      required
                    />
                  </label>
                  <label className="space-y-1 text-xs font-semibold text-foreground/80">
                    Mobile Number *
                    <input
                      type="tel"
                      value={guestPhone}
                      onChange={(e) => setGuestPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      autoComplete="tel"
                      inputMode="tel"
                      className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-base sm:text-sm text-foreground focus:border-gold focus:outline-none"
                      required
                    />
                  </label>
                </div>

                <label className="block space-y-1 text-xs font-semibold text-foreground/80">
                  Email (optional, for price change alerts)
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    inputMode="email"
                    className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-base sm:text-sm text-foreground focus:border-gold focus:outline-none"
                  />
                </label>

                <label className="block space-y-1 text-xs font-semibold text-foreground/80">
                  Special Requests (e.g., ground floor for elderly / indoor parking / early arrival)
                  <textarea
                    rows={2}
                    value={specialRequest}
                    onChange={(e) => setSpecialRequest(e.target.value)}
                    placeholder="Mention ground floor preference (luggage is self-service upstairs) or parking needs..."
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:border-gold focus:outline-none resize-none"
                  />
                </label>
              </div>

              <div className="md:col-span-5">
                <div className="rounded-xl border border-gold/40 bg-secondary/40 overflow-hidden sticky top-2">
                  <div className="relative h-40 w-full">
                    <Image
                      src={roomMeta.image}
                      alt={roomMeta.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[11px] uppercase tracking-wider text-gold-light font-semibold">
                        {activeRate.provider}
                      </p>
                      <p className="font-display text-lg font-bold leading-tight">
                        {roomMeta.name}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 space-y-3 text-sm">
                    <div className="flex justify-between text-muted-foreground">
                      <span>
                        ₹{activeRate.price.toLocaleString("en-IN")} × {nights}{" "}
                        {nights === 1 ? "night" : "nights"}
                      </span>
                      <span className="font-medium text-foreground">
                        ₹{roomSubtotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Est. taxes & fees (12%)</span>
                      <span className="font-medium text-foreground">
                        ₹{estTaxes.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex justify-between pt-3 border-t border-gold/30 font-display font-bold text-base text-primary">
                      <span>Estimated Total</span>
                      <span>₹{grandTotal.toLocaleString("en-IN")}</span>
                    </div>

                    <div className="flex items-start gap-2 rounded-lg bg-background/80 border border-gold/25 p-2.5 text-xs text-muted-foreground">
                      <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>
                        {activeRate.freeCancellation
                          ? "Free cancellation available on this option."
                          : "Check partner cancellation policy before confirming."}{" "}
                        Note: luggage to upper floors is self-service.
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-lg gradient-saffron py-3 text-sm font-bold text-white shadow-gold hover:opacity-95 transition cursor-pointer"
                    >
                      Save Reservation Inquiry
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
