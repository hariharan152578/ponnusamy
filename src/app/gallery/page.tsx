"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

const categories = ["All", "Food", "Restaurant Ambience", "Café", "Events", "Hall Functions"];

const images = [
  { id: 1, category: "Food", url: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400", height: "h-[400px]" },
  { id: 2, category: "Restaurant Ambience", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", height: "h-[250px]" },
  { id: 3, category: "Café", url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800", height: "h-[350px]" },
  { id: 4, category: "Events", url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800", height: "h-[300px]" },
  { id: 5, category: "Hall Functions", url: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800", height: "h-[450px]" },
  { id: 6, category: "Food", url: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400", height: "h-[250px]" },
  { id: 7, category: "Café", url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800", height: "h-[300px]" },
  { id: 8, category: "Food", url: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400", height: "h-[400px]" },
  { id: 9, category: "Restaurant Ambience", url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800", height: "h-[350px]" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages = activeCategory === "All" 
    ? images 
    : images.filter(img => img.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-background -mt-[76px]">
      <PageHero
        title="OUR GALLERY"
        subtitle="Visuals"
        imageSrc="https://images.unsplash.com/photo-1544025162-8316dfa99cb9?auto=format&fit=crop&q=80&w=800"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-12">
        {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat 
                    ? "bg-brand text-surface" 
                    : "bg-surface text-foreground-muted hover:text-brand border border-surface-light"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        {/* Masonry Grid Simulation */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 mt-12 mb-24">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`relative group ${img.height} rounded-[32px] overflow-hidden bg-surface break-inside-avoid shadow-sm hover:shadow-xl transition-shadow duration-500`}
              >
                <img 
                  src={img.url}
                  alt={img.category}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-white font-sans font-bold tracking-widest text-xs uppercase mb-2 text-[#f5b742]">{img.category}</span>
                  <div className="w-12 h-1 bg-[#f5b742] rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100"></div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
          <CallToAction />
</div>
  );
}
