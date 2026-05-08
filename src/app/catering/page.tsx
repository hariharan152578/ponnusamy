"use client";

import { motion } from "framer-motion";
import { Users, Building2, PartyPopper, Utensils, ChefHat, Sparkles, ChevronLeft, ChevronRight, Leaf } from "lucide-react";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import CallToAction from "@/components/CallToAction";

export default function CateringPage() {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="flex flex-col min-h-screen pb-0 bg-background -mt-[76px]">
      <PageHero
        title="EXQUISITE CULINARY"
        subtitle="Experiences Tailored Just For You"
        imageSrc="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=2000"
      >
        <div className="w-full flex justify-center mt-8">
           <button className="px-10 py-3 bg-[#c59c5d] text-white font-bold tracking-widest text-xs uppercase hover:bg-white hover:text-black transition-colors rounded-full">Contact Us</button>
        </div>
      </PageHero>

      {/* About Us Split */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <h4 className="text-[#a43b22] font-bold text-xs tracking-widest uppercase mb-4">About Us</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              Great Catering Goes Beyond <span className="text-[#a43b22]">Delicious Dishes</span>; It's Built on Outstanding Service.
            </h2>
            <div className="w-16 flex space-x-1 mb-8">
               <div className="w-2 h-2 rounded-full bg-[#a43b22]"></div>
               <div className="w-2 h-2 rounded-full bg-[#a43b22]"></div>
               <div className="w-2 h-2 rounded-full bg-[#a43b22]"></div>
               <div className="w-2 h-2 rounded-full bg-[#a43b22]"></div>
            </div>
            <p className="text-foreground-muted mb-6 leading-relaxed text-sm">
              Founded with a love for flavors and a commitment to premium ingredients, we set out to create catering experiences that are as beautiful as they are delicious.
            </p>
            <p className="text-foreground-muted mb-8 leading-relaxed text-sm">
              From humble beginnings in a small kitchen, we've grown to serve thousands, delivering bespoke food solutions tailored to each client's unique vision and taste.
            </p>
            <button className="px-8 py-3 border border-surface-light text-foreground font-bold tracking-widest text-xs uppercase hover:border-[#a43b22] hover:text-[#a43b22] transition-colors rounded-md shadow-sm bg-white">Learn More</button>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4 h-[500px]">
             {/* Top Left Image */}
             <div className="relative rounded-2xl overflow-hidden shadow-sm">
               <Image src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=600" alt="Food Setup" fill unoptimized className="object-cover" />
             </div>
             {/* Top Right Orange Card */}
             <div className="bg-[#a43b22] rounded-2xl p-8 flex flex-col items-center justify-center text-center text-white shadow-sm hover:bg-[#8f331c] transition-colors cursor-pointer">
               <Leaf size={40} className="mb-4" />
               <h3 className="font-serif font-bold text-xl">Our Approach to Reducing Waste</h3>
             </div>
             {/* Bottom Left Orange Card */}
             <div className="bg-[#a43b22] rounded-2xl p-8 flex flex-col justify-center text-white shadow-sm hover:bg-[#8f331c] transition-colors cursor-pointer">
               <h3 className="font-serif font-bold text-2xl mb-2">Opening Hours</h3>
               <p className="text-[10px] uppercase tracking-widest opacity-80">MON - SAT: 9:00 AM - 7:00 PM</p>
               <p className="text-[9px] uppercase tracking-widest opacity-60 mt-1">Sun: Event Bookings Only</p>
             </div>
             {/* Bottom Right Image */}
             <div className="relative rounded-2xl overflow-hidden shadow-sm">
               <Image src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600" alt="Buffet Chafing Dishes" fill unoptimized className="object-cover" />
             </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#fdfaf8] relative">
         {/* Background pattern simulation */}
         <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23a43b22\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
         
         <div className="relative z-10 max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
               <h4 className="text-[#a43b22] font-bold text-xs tracking-widest uppercase mb-4">Our Services</h4>
               <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Premium Catering Services for Every Occasion</h2>
               <div className="flex justify-center items-center space-x-2">
                 <div className="w-1 h-1 rounded-full bg-[#a43b22]"></div>
                 <div className="w-1 h-1 rounded-full bg-[#a43b22]"></div>
                 <div className="w-1.5 h-1.5 rounded-full bg-[#a43b22]"></div>
                 <div className="w-1 h-1 rounded-full bg-[#a43b22]"></div>
                 <div className="w-1 h-1 rounded-full bg-[#a43b22]"></div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {[
                 { icon: Users, title: "Wedding Catering", desc: "Make your big day exceptional with thoughtfully crafted menus, refined presentation, and flawless service." },
                 { icon: Building2, title: "Corporate Catering", desc: "From small meetings to major events, we deliver expert catering that keeps your team focused and energized." },
                 { icon: PartyPopper, title: "Private Party Catering", desc: "Enjoy birthdays, anniversaries, and gatherings with personalized menus created to match your style." },
                 { icon: Sparkles, title: "Outdoor Catering", desc: "Add energy to your event with interactive food stations, BBQ counters, and outdoor catering setups." },
                 { icon: ChefHat, title: "Buffet & Plated Service", desc: "Whether you choose a classic buffet or a high-end plated setup, we provide beautifully prepared dishes." },
                 { icon: Utensils, title: "Custom Menu Creation", desc: "Got a theme in mind? Our chefs craft custom menus tailored to your tastes, dietary needs, and event theme." }
               ].map((srv, idx) => (
                 <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white p-8 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#a43b22]/5 group hover:-translate-y-1 transition-transform">
                    <div className="w-16 h-16 bg-[#fdfaf8] rounded-full flex items-center justify-center mb-6 border border-[#a43b22]/10 group-hover:bg-[#a43b22] transition-colors duration-500">
                      <srv.icon size={32} className="text-[#a43b22] group-hover:text-white transition-colors duration-500 stroke-[1.5]" />
                    </div>
                    <h3 className="font-serif font-bold text-xl mb-3 text-foreground">{srv.title}</h3>
                    <p className="text-sm text-foreground-muted mb-6 leading-relaxed">{srv.desc}</p>
                    <button className="text-[#a43b22] font-bold text-[10px] uppercase tracking-widest hover:text-[#8f331c] transition-colors">Show More</button>
                 </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* Gallery Carousel (Strip) */}
      <section className="py-24 bg-surface overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 relative">
          <div className="flex justify-between absolute top-1/2 -translate-y-1/2 left-0 right-0 z-20 px-2 sm:px-8 pointer-events-none">
             <button className="w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-foreground pointer-events-auto hover:bg-surface-light transition-colors">
               <ChevronLeft size={24} />
             </button>
             <button className="w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-foreground pointer-events-auto hover:bg-surface-light transition-colors">
               <ChevronRight size={24} />
             </button>
          </div>

          <div className="flex space-x-6 overflow-x-auto pb-8 snap-x scrollbar-hide">
             {[
               { title: "Mini Appetizers", img: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=400" },
               { title: "Buffet Table Full of Food", img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=400" },
               { title: "Salads and Fruits", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=400" },
               { title: "Mini Sandwiches", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400" },
               { title: "Gourmet Desserts", img: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=400" }
             ].map((item, idx) => (
                <div key={idx} className="shrink-0 w-[280px] h-[400px] rounded-2xl overflow-hidden relative snap-center shadow-lg group cursor-pointer">
                   <Image src={item.img} alt={item.title} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                   <div className="absolute bottom-6 left-6 right-6">
                     <h4 className="text-white font-serif font-bold text-lg">{item.title}</h4>
                   </div>
                </div>
             ))}
          </div>
        </div>
      </section>

      {/* Discount Banner Footer */}
      <section className="relative h-[400px] flex items-center bg-[#0a0f0d]">
         <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000" alt="Discount Banner" fill unoptimized className="object-cover opacity-30" />
         <div className="absolute inset-0 bg-gradient-to-r from-black/90 to-black/50" />
         
         {/* Torn paper effect overlay (simulated with SVG path at top) */}
         <div className="absolute top-0 left-0 right-0 h-8 md:h-12">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full fill-surface">
              <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"></path>
            </svg>
         </div>

         <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-2xl">
               <h4 className="text-[#a43b22] font-bold text-[10px] tracking-widest uppercase mb-4 bg-white/10 inline-block px-3 py-1 rounded-full">Discount Offer</h4>
               <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-8 leading-tight">
                 Get up to <span className="text-[#a43b22]">50% Off</span> on Our Traditional Menu
               </h2>
               <button className="px-10 py-4 bg-[#a43b22] text-white font-bold tracking-widest text-xs uppercase hover:bg-[#852f1b] transition-colors rounded-sm shadow-xl">Claim Offer</button>
            </div>
         </div>
      </section>
          <CallToAction />
</div>
  );
}
