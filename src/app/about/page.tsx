"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

export default function AboutPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const instagramImages = [
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600",
    "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=400",
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=400",
  ];

  return (
    <div className="flex flex-col min-h-screen bg-surface -mt-[76px]">
      {/* Hero Section */}
      <PageHero
        title="OUR STORY"
        subtitle="Discover"
        imageSrc="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=2000"
      >
        <div className="w-full flex justify-center mt-8">
          <Link href="/contact" className="px-10 py-3 bg-white text-black font-semibold uppercase tracking-widest text-sm hover:bg-brand hover:text-white transition-colors duration-300">
            Book Now
          </Link>
        </div>
      </PageHero>

      {/* Discover Our Story */}
      <section className="py-24 md:py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Text Column */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeUp}
              className="text-center lg:text-left flex flex-col items-center lg:items-center"
            >
              <div className="flex flex-col items-center text-center w-full">
                <span className="font-[family-name:var(--font-script)] text-[#c59c5d] text-7xl md:text-[110px] -mb-8 md:-mb-12 relative z-10">
                  Discover
                </span>
                <h2 className="text-4xl md:text-[42px] font-serif font-bold text-foreground tracking-[0.15em] uppercase relative z-0">
                  Our Story
                </h2>
                
                {/* Separator Icon */}
                <div className="my-10 text-[#c59c5d]/50">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L14.39 8.26L21 9.27L16.21 13.97L17.33 20.53L12 17.77L6.67 20.53L7.79 13.97L3 9.27L9.61 8.26L12 2Z" />
                  </svg>
                </div>
              </div>

              <div className="space-y-6 text-foreground-muted text-sm md:text-[15px] leading-loose max-w-lg mx-auto text-center md:text-justify">
                <p>
                  Ponnusamy Hotel – bringing authentic flavors and traditions where over 250 spices and colorful ingredients thrive. The construction of our iconic restaurant was carried out simultaneously with the development of the culinary district in the early years. Careful consideration was given to the special setting, such that architecture conformed to the contours of the land, the dignity of mature traditions, and the preservation of heritage.
                </p>
                <p>
                  In 2001, Ponnusamy was officially opened. The result is an unobtrusive dining room with full height glass windows, beckoning the greenery indoors, and allowing guests to dine whilst still comfortably ensconced in cool surroundings. Decades-old majestic palm trees stand like sentries, guardian-witness to the earthy beauty that is the Ponnusamy legacy.
                </p>
              </div>
            </motion.div>

            {/* Images Column */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col space-y-6 lg:-ml-12"
            >
              <div className="w-full h-64 md:h-[350px] relative rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-[6px] border-white z-0 lg:ml-12">
                <Image unoptimized src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1000" 
                  alt="Restaurant Interior"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="w-full h-64 md:h-[350px] relative rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-[6px] border-white transform lg:-translate-x-12 lg:-mt-24 z-10">
                <Image unoptimized src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1000" 
                  alt="Signature Dish"
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-3 right-4 text-white text-[11px] font-sans tracking-wider drop-shadow-md">
                  Signature Dish
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Instagram Happenings */}
      <section className="pt-16 pb-0 bg-surface">
        <div className="text-center mb-12 flex flex-col items-center">
          <span className="font-[family-name:var(--font-script)] text-[#c59c5d] text-6xl md:text-[85px] -mb-6 md:-mb-8 relative z-10">
            Instagram
          </span>
          <h2 className="text-3xl md:text-[42px] font-serif font-bold text-foreground tracking-[0.2em] uppercase relative z-0">
            HAPPENINGS
          </h2>
        </div>

        <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-0">
          {instagramImages.map((src, idx) => (
            <div key={idx} className="relative aspect-square overflow-hidden group cursor-pointer">
              <Image unoptimized src={src} 
                alt={`Instagram feed ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 text-white transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
          <CallToAction />
</div>
  );
}
