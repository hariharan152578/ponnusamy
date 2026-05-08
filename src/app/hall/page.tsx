"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function HallPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background -mt-[76px]">
      {/* Hero Section */}
      <PageHero
        title="CEREMONY HALL"
        subtitle="A grand venue for your most cherished moments"
        imageSrc="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=2000"
      />

      {/* Section 1: Stunning Tablescapes */}
      <section className="bg-[#fcfaf8] py-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Left Collage */}
          <div className="lg:w-5/12 flex flex-col gap-6 relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative w-full h-[400px] md:h-[550px] shadow-sm">
              <Image src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800" alt="Tablescape" fill unoptimized className="object-cover" />
            </motion.div>
            <div className="grid grid-cols-2 gap-6">
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative w-full aspect-square shadow-sm">
                <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400" alt="Detail 1" fill unoptimized className="object-cover" />
              </motion.div>
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative w-full aspect-square shadow-sm">
                <Image src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=400" alt="Detail 2" fill unoptimized className="object-cover" />
              </motion.div>
            </div>
          </div>
          
          {/* Right Content */}
          <div className="lg:w-7/12 flex flex-col pt-10 md:pt-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-10 relative">
              <h2 className="font-serif italic text-6xl md:text-8xl font-light text-gray-700 absolute -top-12 md:-top-16 left-0 z-10">Stunning</h2>
              <div className="border-t border-gray-400 w-full pt-6 relative z-0">
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl uppercase tracking-[0.15em] text-gray-900 mt-2">Tablescapes</h1>
              </div>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-md ml-0 lg:ml-12 mb-16">
              <p className="text-sm text-gray-600 leading-relaxed font-sans">
                Take your dining experience to the next level with our stunning tablescapes! We know the table is the centerpiece of any celebration, and our team creates beautiful setups that show off your personal style. From chic place settings to eye-catching centerpieces, every detail is carefully chosen to make your table a true showstopper. Imagine tables decked out with gorgeous flowers, shimmering glassware, and luxurious linens, welcoming your guests to enjoy an unforgettable meal.
              </p>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative w-[90%] md:w-[70%] aspect-[4/3] self-end lg:mr-10 shadow-sm">
              <Image src="https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=600" alt="Tablescape Detail" fill unoptimized className="object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Floral Design */}
      <section className="bg-[#1c1c1c] text-white py-32 px-4 sm:px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative">
              <h2 className="font-serif italic text-6xl md:text-8xl font-light -mb-4 md:-mb-6 relative z-10">Floral</h2>
              <h1 className="font-sans text-2xl md:text-3xl uppercase tracking-[0.3em] font-light pl-4 md:pl-8 text-white/90">Design</h1>
            </motion.div>
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="max-w-md md:pb-2">
              <h4 className="text-xs font-sans tracking-widest uppercase mb-4 text-white/80">Elevate your space, one bloom at a time.</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Welcome to a world where blossoms tell a story! At Glam Haus Design Co. we specialize in crafting stunning floral arrangements perfect for any occasion. Whether you're celebrating a wedding, hosting a glamorous event, or simply wanting to brighten your space, our exquisite designs are tailored to bring joy and beauty to your life.
              </p>
            </motion.div>
          </div>
          
          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative w-full aspect-[4/5] shadow-lg">
              <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400" alt="Floral 1" fill unoptimized className="object-cover" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative w-full aspect-[4/5] md:mt-16 shadow-lg">
              <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400" alt="Floral 2" fill unoptimized className="object-cover" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="relative w-full aspect-[4/5] shadow-lg">
              <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400" alt="Floral 3" fill unoptimized className="object-cover" />
            </motion.div>
          </div>
          
          <div className="flex justify-center">
            <Link href="/contact" className="px-10 py-4 border border-white/30 text-white font-sans text-xs tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-colors duration-300">
              Request a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: Seasonal & Holiday Decor */}
      <section className="bg-[#9bb0a5] text-white py-32 px-4 sm:px-6 lg:px-12 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16 lg:gap-20">
          
          {/* Left Content */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="md:w-1/2 text-center md:text-right">
            <h2 className="font-serif text-5xl md:text-6xl font-light mb-8 leading-[1.1] tracking-wide">
              SEASONAL &<br />HOLIDAY DECOR
            </h2>
            <p className="text-sm text-white/90 leading-relaxed font-sans max-w-md ml-auto">
              Embrace the magic of each season with our enchanting holiday decor! From cozy autumn gatherings adorned with vibrant leaves and pumpkins to glamorous winter wonderlands draped in twinkling lights and evergreen accents, we create settings that capture the essence of the season. Our designs are infused with warmth and charm ensuring your guests feel welcomed and inspired.
            </p>
          </motion.div>
          
          {/* Right Collage */}
          <div className="md:w-1/2 relative min-h-[600px] w-full">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="absolute top-0 right-10 md:right-20 w-[65%] aspect-square z-10 border-[6px] border-[#9bb0a5] shadow-xl">
              <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400" alt="Holiday Decor 1" fill unoptimized className="object-cover" />
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="absolute top-[35%] right-0 w-[45%] aspect-[4/5] z-20 border-[6px] border-[#9bb0a5] shadow-xl">
              <Image src="https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=400" alt="Holiday Decor 2" fill unoptimized className="object-cover" />
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }} className="absolute bottom-10 left-4 md:left-10 w-[55%] aspect-square z-30 border-[6px] border-[#9bb0a5] shadow-xl">
              <Image src="https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=600" alt="Holiday Decor 3" fill unoptimized className="object-cover" />
            </motion.div>
          </div>
          
        </div>
      </section>

          <CallToAction />
</div>
  );
}
