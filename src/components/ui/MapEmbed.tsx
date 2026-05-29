"use client";

import { useState } from "react";

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.826434319712!2d73.89769147519094!3d18.491519482596466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c11b81d1ae11%3A0x59bc1110ec77aa50!2sVirtuebyte%20Private%20Limited!5e0!3m2!1sen!2sin!4v1738230554827!5m2!1sen!2sin";

const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Virtuebyte+Private+Limited+Wanowrie+Pune";

interface MapEmbedProps {
  className?: string;
  minHeight?: string;
}

/** Loads Google Maps iframe only after user interaction (avoids third-party scripts on load). */
export default function MapEmbed({
  className = "",
  minHeight = "320px",
}: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        src={MAP_EMBED_SRC}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="VirtueByte Office Location"
        className={className}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-[20px] bg-[#E5A2FF0A] border border-[#E5A2FF0A] px-6 py-10 text-center ${className}`}
      style={{ minHeight }}
    >
      <p className="text-text-light text-[16px] max-w-sm">
        Interactive map loads on request — keeps this page free of Google scripts until you need directions.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="bg-primary text-white font-semibold uppercase text-[14px] px-6 py-3 rounded-[12px] hover:shadow-[0_0_20px_rgba(246,146,30,0.5)] transition-all"
        >
          Load map
        </button>
        <a
          href={MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary font-semibold text-[14px] uppercase hover:text-white transition-colors"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
