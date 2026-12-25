"use client";

import React from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { GalleryItem } from "@/data/hotel-data";
import { X } from "lucide-react";

interface LightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  return (
    <Dialog open={Boolean(item)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="w-[calc(100vw-1rem)] sm:w-full max-w-4xl p-0 bg-deep border-gold/40 overflow-hidden text-white rounded-2xl [&>button]:hidden">
        <DialogTitle className="sr-only">
          {item ? item.title : "Gallery Preview"}
        </DialogTitle>
        {item && (
          <div className="relative">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-gold-light border border-gold/40 hover:bg-black/80 transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="relative w-full aspect-[16/10] bg-black">
              <Image
                src={item.src}
                alt={item.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-5 gradient-royal border-t border-gold/30 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-gold">
                  {item.category}
                </span>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-white/75 mt-0.5">{item.caption}</p>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
