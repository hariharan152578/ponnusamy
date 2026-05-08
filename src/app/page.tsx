"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Heart, MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

const SectionHeader = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <div className="flex justify-between items-start mb-8">
    <div className="max-w-xl">
      <h2 className="text-2xl md:text-3xl font-serif text-foreground leading-tight">{title}</h2>
      {subtitle && <p className="text-foreground-muted mt-2">{subtitle}</p>}
    </div>
    <div className="w-10 h-10 rounded-full bg-surface shadow-sm border border-surface-light flex items-center justify-center text-foreground-muted hover:text-brand transition-colors cursor-pointer shrink-0">
      <Heart size={18} />
    </div>
  </div>
);

export default function Home() {
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const showcases = [
    { name: "Traditional Biryani", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600" }, // Replaced broken Unsplash image
    { name: "Ceremony Hall", img: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=600" },
    { name: "Premium Catering", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600" },
    { name: "Café Delights", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600" },
    { name: "Signature Spices", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=600" },
    { name: "Outdoor Events", img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-background pb-24 -mt-[76px]">
      {/* Hero Banner */}
      <PageHero 
        title="PONNUSAMY" 
        subtitle="A Legacy of Taste" 
        imageSrc="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
      >
        <p className="text-white/90 text-xs md:text-sm max-w-sm leading-relaxed font-medium text-center md:text-left drop-shadow-md">
          Experience the finest traditional dining, premium catering, and majestic event halls. Crafted for memories that last a lifetime.
        </p>
        <Link href="/about" className="flex items-center space-x-2 bg-[#8da08e]/90 backdrop-blur-md border border-white/20 text-white px-5 py-2.5 rounded-full hover:bg-[#728573]/90 transition-colors text-xs font-bold tracking-widest uppercase shrink-0">
          <span>View Story</span>
          <div className="w-5 h-5 rounded-full bg-white text-[#8da08e] flex items-center justify-center">
            <ArrowRight size={12} />
          </div>
        </Link>
      </PageHero>

      {/* Grid Showcase */}
      <section className="mt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeader 
          title="Everything you will see, taste, and experience" 
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {showcases.map((item, idx) => (
            <motion.div 
              key={idx}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden group shadow-sm border border-surface-light"
            >
              <Image unoptimized src={item.img} 
                alt={item.name}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <div className="bg-white/95 backdrop-blur-sm px-5 py-1.5 rounded-full text-[10px] font-bold text-brand tracking-widest uppercase shadow-sm">
                  {item.name}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      {/* Program / Highlights Layout */}
      <section className="mt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <SectionHeader title="Our Services Program" />
        
        <div className="space-y-6">
          {/* Card 1 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-surface border border-surface-light rounded-[40px] p-4 md:p-6 flex flex-col md:flex-row gap-6 shadow-sm"
          >
            <div className="flex-1 p-2 md:p-4 flex flex-col justify-center">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif font-bold text-foreground">Restaurant Dining</h3>
                  <span className="bg-[#8da08e] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Dine-In</span>
                </div>
                <p className="text-foreground-muted text-sm leading-relaxed mb-4">
                  Experience the finest traditional dining in our unobtrusive dining room with full-height glass windows. Gather with family and explore our signature dishes cooked with decades of heritage.
                </p>
                <Link href="/restaurant" className="text-brand text-xs font-bold uppercase tracking-widest hover:underline flex items-center">
                  Explore Menu <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-3 h-[250px]">
              <div className="relative rounded-3xl overflow-hidden h-full">
                <Image unoptimized sizes="(max-width: 768px) 100vw, 50vw" src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=400" alt="Dine 1" fill className="object-cover" />
              </div>
              <div className="grid grid-rows-2 gap-3">
                <div className="relative rounded-3xl overflow-hidden">
                  <Image unoptimized sizes="(max-width: 768px) 100vw, 50vw" src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600" alt="Dine 2" fill className="object-cover" />
                </div>
                <div className="relative rounded-3xl overflow-hidden">
                  <Image unoptimized sizes="(max-width: 768px) 100vw, 50vw" src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=400" alt="Dine 3" fill className="object-cover" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-surface border border-surface-light rounded-[40px] p-4 md:p-6 flex flex-col md:flex-row-reverse gap-6 shadow-sm"
          >
            <div className="flex-1 p-2 md:p-4 flex flex-col justify-center">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif font-bold text-foreground">Premium Catering</h3>
                  <span className="bg-[#8da08e] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Events</span>
                </div>
                <p className="text-foreground-muted text-sm leading-relaxed mb-4">
                  Grand feasts for your big day, featuring traditional and modern spreads. Whether it's a corporate event or an outdoor wedding, our bespoke catering ensures flawless service and unforgettable flavors.
                </p>
                <Link href="/catering" className="text-brand text-xs font-bold uppercase tracking-widest hover:underline flex items-center">
                  View Packages <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-3 h-[250px]">
              <div className="grid grid-rows-2 gap-3">
                <div className="relative rounded-3xl overflow-hidden">
                  <Image unoptimized sizes="(max-width: 768px) 100vw, 50vw" src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=400" alt="Cat 1" fill className="object-cover" />
                </div>
                <div className="relative rounded-3xl overflow-hidden">
                  <Image unoptimized sizes="(max-width: 768px) 100vw, 50vw" src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=400" alt="Cat 2" fill className="object-cover" />
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden h-full">
                <Image unoptimized sizes="(max-width: 768px) 100vw, 50vw" src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=400" alt="Cat 3" fill className="object-cover" />
              </div>
            </div>
          </motion.div>
          
          {/* Card 3 */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-surface border border-surface-light rounded-[40px] p-4 md:p-6 flex flex-col lg:flex-row gap-6 shadow-sm items-center"
          >
             <div className="flex-1 grid grid-cols-3 gap-3 h-[140px] w-full">
                <div className="relative rounded-3xl overflow-hidden"><Image unoptimized sizes="(max-width: 768px) 33vw, 25vw" src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400" alt="Cafe 1" fill className="object-cover" /></div>
                <div className="relative rounded-3xl overflow-hidden"><Image unoptimized sizes="(max-width: 768px) 33vw, 25vw" src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400" alt="Cafe 2" fill className="object-cover" /></div>
                <div className="relative rounded-3xl overflow-hidden"><Image unoptimized sizes="(max-width: 768px) 33vw, 25vw" src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=400" alt="Cafe 3" fill className="object-cover" /></div>
             </div>
             <div className="flex-1 p-2 md:p-4 w-full">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-serif font-bold text-foreground">The Café & Blog</h3>
                  <span className="bg-[#8da08e] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">Chill</span>
                </div>
                <p className="text-foreground-muted text-sm mb-4">Youth-friendly vibes, premium roasts, and the latest event news.</p>
                <Link href="/cafe" className="text-brand text-xs font-bold uppercase tracking-widest hover:underline flex items-center">
                  Explore Café <ArrowRight size={14} className="ml-1" />
                </Link>
             </div>
          </motion.div>

        </div>
      </section>
      {/* Map Section */}
      <section className="mt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-start mb-8">
          <h2 className="text-2xl md:text-3xl font-serif text-foreground leading-tight">Your event journey starts here<br/>— see our location</h2>
          <div className="w-10 h-10 rounded-full bg-surface shadow-sm border border-surface-light flex items-center justify-center text-foreground-muted cursor-pointer shrink-0 hover:text-brand transition-colors">
            <MapPin size={18} />
          </div>
        </div>
        
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          className="relative w-full h-[400px] md:h-[500px] rounded-[40px] overflow-hidden bg-surface shadow-sm border border-surface-light p-4 md:p-6"
        >
          <div className="w-full h-full rounded-[32px] flex items-center justify-center relative overflow-hidden">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29743.887495189007!2d77.8704166!3d11.3693694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba961978d411129%3A0x8e2205be9bbef6b0!2sTiruchengode%20Ponnusamy%20High%20Class%20Vegetarian%20Restaurant!5e1!3m2!1sen!2sin!4v1778265080872!5m2!1sen!2sin" 
              className="absolute inset-0 w-full h-full border-0 transition-all duration-700"
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-6 right-6">
              <Link href="/contact" className="flex items-center space-x-2 bg-[#8da08e] text-white px-5 py-2.5 rounded-full hover:bg-[#728573] transition-colors text-xs font-bold tracking-widest uppercase shadow-md">
                <span>Book Location</span>
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight size={12} />
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
          <CallToAction />
</div>
  );
}
