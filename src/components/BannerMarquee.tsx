import React from 'react';

export const BannerMarquee: React.FC = () => {
  const text = "AVAILABLE FOR SALE • CONTACT HITENDERADUBEY@GMAIL.COM • OWNED BY TRANSFORMIS • ";
  // Repeat the text to ensure it covers more than the screen width for smooth looping
  const repeatedText = Array(10).fill(text).join("");

  return (
    <div className="bg-primary text-on-primary py-1.5 md:py-2 overflow-hidden whitespace-nowrap border-b border-primary-container/20 select-none z-[60]">
      <div className="animate-marquee inline-block whitespace-nowrap">
        <span className="text-[10px] md:text-xs font-bold tracking-[0.25em] uppercase px-4">
          {repeatedText}
        </span>
      </div>
    </div>
  );
};

export default BannerMarquee;
