"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageSrc: string;
  children?: React.ReactNode;
}

export default function PageHero({ title, subtitle, imageSrc, children }: PageHeroProps) {
  return (
    <section className="pt-4 md:pt-8 px-2 sm:px-4 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[65vh] min-h-[500px] w-full rounded-[40px] md:rounded-[60px] overflow-hidden shadow-sm border border-surface-light"
      >
        <Image 
          src={imageSrc}
          alt={title}
          fill
          unoptimized
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        
        {/* Decorative Squiggly Line */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-80">
          <svg width="100%" height="300" viewBox="0 0 1200 300" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M-100 150 C 100 0, 300 300, 500 150 C 700 0, 900 300, 1100 150 C 1300 0, 1300 150, 1300 150" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          {subtitle && (
            <span className="text-white/90 text-sm md:text-base font-medium tracking-widest uppercase mb-4 drop-shadow-md">
              {subtitle}
            </span>
          )}
          <h1 className="text-4xl md:text-7xl font-serif font-bold text-white tracking-widest uppercase drop-shadow-xl z-10 text-center max-w-4xl">
            {title}
          </h1>
        </div>

        {children && (
          <div className="absolute bottom-6 left-6 right-6 flex flex-col md:flex-row justify-between items-center md:items-end gap-4 z-20">
            {children}
          </div>
        )}
      </motion.div>
    </section>
  );
}
