"use client";

import QuoteCard from "@/components/QuoteCard";
import quotes from "@/data/quotes";

export default function Home() {
  return (
    <div className="w-full h-screen overflow-y-scroll snap-y snap-mandatory">
      {quotes.map((quote, index) => (
        <div key={index} className="w-full h-screen snap-start">
          <QuoteCard quote={quote} />
        </div>
      ))}
    </div>
  );
}
