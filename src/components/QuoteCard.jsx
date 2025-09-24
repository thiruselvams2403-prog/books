"use client";

import { Heart, Share2 } from "lucide-react";
import { useState } from "react";

export default function QuoteCard({ quote }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="w-full h-screen flex flex-col justify-start items-center text-center p-4 sm:p-6 bg-gradient-to-br from-purple-500 to-pink-500 text-white">
      
      {/* Book Image - fixed size */}
      {quote.image && (
        <img
          src={quote.image}
          alt={quote.book}
          className="w-64 h-80 md:w-64 md:h-80 object-cover rounded-lg shadow-lg mb-4"
        />
      )}

      {/* Quote text */}
      <p className="text-lg sm:text-xl md:text-2xl italic mb-3 leading-snug px-2">
        “{quote.text}”
      </p>

      {/* Author */}
      <h3 className="font-semibold text-base sm:text-lg md:text-xl">{quote.author}</h3>

      {/* Book title */}
      <p className="text-sm sm:text-base md:text-lg mb-6">— {quote.book}</p>

      {/* Like & Share buttons */}
      <div className="flex gap-6 mb-6">
        <button
          onClick={() => setLiked(!liked)}
          className="flex items-center gap-2 p-2 rounded-full"
        >
          <Heart
            size={28}
            color={liked ? "red" : "white"}
            fill={liked ? "red" : "none"}
            className="transition-all duration-300"
          />
        </button>
        <button className="flex items-center gap-2 p-2 rounded-full">
          <Share2 size={28} className="text-white" />
        </button>
      </div>

      {/* Extra spacing below buttons */}
      <div className="h-8 sm:h-12 md:h-16"></div>
    </div>
  );
}
