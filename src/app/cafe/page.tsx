"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Star, CheckCircle2, ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import CallToAction from "@/components/CallToAction";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const popularBites = [
  { name: "Classic Cappuccino", desc: "Rich espresso topped with deeply frothed milk.", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400" },
  { name: "Avocado Toast", desc: "Sourdough bread, smashed avocado, and chili flakes.", img: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&q=80&w=400" },
  { name: "Blueberry Muffin", desc: "Freshly baked daily with organic blueberries.", img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=400" },
  { name: "Caramel Macchiato", desc: "Espresso, vanilla syrup, milk, and caramel drizzle.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400" }
];

const cafeMenu = [
  { name: "Espresso", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=300" },
  { name: "Latte Art", img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=300" },
  { name: "Club Sandwich", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=300" },
  { name: "Chocolate Cake", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=300" },
  { name: "Mocha Frappe", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=300" },
  { name: "Croissant", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=300" },
  { name: "Green Tea", img: "https://images.unsplash.com/photo-1625938146369-adc83368bda7?auto=format&fit=crop&q=80&w=300" },
  { name: "Vegan Salad", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=300" }
];

const cafeEvents = [
  { title: "Acoustic Night", date: "Friday, 7:00 PM", desc: "Join us for a relaxing evening of live acoustic music and discounted lattes.", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600" },
  { title: "Coffee Tasting Workshop", date: "Saturday, 10:00 AM", desc: "Learn the art of coffee tasting with our master roasters.", img: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=600" },
  { title: "Open Mic Sunday", date: "Sunday, 5:00 PM", desc: "Show off your talents! Poetry, music, and comedy welcome.", img: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400" }
];

export default function CafePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fcfbf7] -mt-[76px] text-gray-900 pb-20">
      
      {/* HERO SECTION */}
      <PageHero 
        title="THE CAFE" 
        subtitle="Brews, Bites & Great Vibes" 
        imageSrc="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000"
      >
        <div className="w-full flex justify-center mt-8 space-x-4">
          <Link href="/menu" className="px-8 py-3 bg-[#f5b742] text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-[#e0a638] transition-colors">
            View Menu
          </Link>
          <Link href="/contact" className="px-8 py-3 bg-white text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-gray-50 transition-colors">
            Visit Cafe
          </Link>
        </div>
      </PageHero>

      {/* Popular Bites */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex justify-between items-end mb-12">
           <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight">Popular Bites</h2>
           <div className="hidden sm:flex space-x-2">
             <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#f5b742] hover:border-[#f5b742] transition-colors">
               <ChevronLeft size={20} />
             </button>
             <button className="w-10 h-10 rounded-full bg-[#f5b742] flex items-center justify-center text-white hover:bg-[#e0a638] transition-colors">
               <ChevronRight size={20} />
             </button>
           </div>
         </motion.div>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularBites.map((item, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-3xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)] text-center group">
                 <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-6 relative group-hover:scale-105 transition-transform duration-500 shadow-md">
                   <Image src={item.img} alt={item.name} fill unoptimized className="object-cover" />
                 </div>
                 <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                 <div className="flex justify-center space-x-1 mb-3">
                   {[1,2,3,4,5].map((star) => <Star key={star} size={14} className="fill-[#f5b742] text-[#f5b742]" />)}
                 </div>
                 <p className="text-xs text-gray-500 mb-6 line-clamp-2">{item.desc}</p>
                 <button className="px-6 py-2 border border-[#f5b742] text-[#f5b742] text-xs font-bold rounded-full hover:bg-[#f5b742] hover:text-white transition-colors">Order Now</button>
              </motion.div>
            ))}
         </div>
      </section>

      {/* More Than Just Coffee */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full bg-[#fdf5e6] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
               <div className="w-full h-[400px] sm:h-[500px] relative rounded-full overflow-hidden border-8 border-white shadow-xl">
               <Image src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=300" alt="Avatar" fill unoptimized className="object-cover" />
               </div>
               {/* Decorative circles */}
               <div className="absolute top-10 right-0 w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg"><Image src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=200" alt="Coffee" fill unoptimized className="object-cover" /></div>
               <div className="absolute bottom-20 left-0 w-20 h-20 rounded-full border-4 border-white overflow-hidden shadow-lg"><Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=200" alt="Cake" fill unoptimized className="object-cover" /></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
               <h2 className="text-4xl md:text-5xl font-bold font-sans tracking-tight mb-6 leading-tight">We Are More Than<br />Just Coffee</h2>
               <p className="text-sm text-gray-500 leading-relaxed mb-8">
                 Experience the perfect blend of artisanal coffee and a relaxing atmosphere. Whether you are working, studying, or catching up with friends, our cafe is designed to be your comfortable escape from the daily rush.
               </p>
               <div className="grid grid-cols-2 gap-y-4 mb-8">
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Premium Roasts</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Fast Wi-Fi</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Vegan Options</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Cozy Atmosphere</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Fresh Pastries</div>
               </div>
               <button className="px-8 py-3 bg-[#f5b742] text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-[#e0a638] transition-colors">Learn More</button>
            </motion.div>
         </div>
      </section>

      {/* Our Cafe Menu */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
             <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight mb-8">Our Cafe Menu</h2>
             <div className="flex flex-wrap justify-center gap-4 mb-16">
               <button className="px-6 py-2 bg-[#f5b742] text-black rounded-full text-xs font-bold shadow-sm">All Items</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Hot Coffees</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Iced Drinks</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Pastries</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Sandwiches</button>
             </div>
           </motion.div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cafeMenu.map((item, idx) => (
                <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-[#fcfbf7] rounded-3xl p-6 border border-gray-100 text-center group hover:shadow-md transition-shadow">
                   <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-4 relative group-hover:scale-105 transition-transform duration-500 shadow-sm border-2 border-white">
                     <Image src={item.img} alt={item.name} fill unoptimized className="object-cover" />
                   </div>
                   <h3 className="font-bold text-base mb-1 text-gray-800">{item.name}</h3>
                   <div className="flex justify-center space-x-1 mb-2">
                     {[1,2,3,4,5].map((star) => <Star key={star} size={10} className="fill-[#f5b742] text-[#f5b742]" />)}
                   </div>
                   <p className="text-[10px] text-gray-400 mb-4 line-clamp-2">Freshly prepared and made to order with the finest ingredients.</p>
                   <button className="px-4 py-1.5 bg-white border border-[#f5b742] text-[#f5b742] text-[10px] font-bold rounded-full hover:bg-[#f5b742] hover:text-white transition-colors">Add To Cart</button>
                </motion.div>
              ))}
           </div>
         </div>
      </section>

      {/* NEW: Cafe Events Section */}
      <section className="py-24 bg-[#fdf5e6]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex justify-between items-end mb-12">
             <div>
               <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight mb-4 text-gray-900">Upcoming Events</h2>
               <p className="text-sm text-gray-600">Join our vibrant community. Great vibes, great people.</p>
             </div>
             <div className="hidden sm:flex space-x-2">
               <button className="w-10 h-10 rounded-full border border-[#f5b742] text-[#f5b742] flex items-center justify-center hover:bg-[#f5b742] hover:text-white transition-colors">
                 <ChevronLeft size={20} />
               </button>
               <button className="w-10 h-10 rounded-full bg-[#f5b742] flex items-center justify-center text-white hover:bg-[#e0a638] transition-colors">
                 <ChevronRight size={20} />
               </button>
             </div>
           </motion.div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {cafeEvents.map((event, idx) => (
                <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-[#f5b742]/20 flex flex-col group">
                   <div className="relative h-56 w-full overflow-hidden">
                     <Image src={event.img} alt={event.title} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-500" />
                     <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-gray-900 flex items-center">
                        <Calendar size={14} className="mr-1.5 text-[#f5b742]" /> {event.date}
                     </div>
                   </div>
                   <div className="p-8 flex flex-col flex-grow">
                     <h3 className="font-bold text-xl mb-3 text-gray-900">{event.title}</h3>
                     <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed">{event.desc}</p>
                     <button className="w-full py-3 border border-[#f5b742] text-[#f5b742] font-bold text-xs uppercase tracking-widest rounded-full hover:bg-[#f5b742] hover:text-white transition-colors">
                        Join Event
                     </button>
                   </div>
                </motion.div>
              ))}
           </div>
         </div>
      </section>

      {/* Promotion Banner */}
      <section className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-[40px] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between border shadow-lg border-gray-100">
            <div className="md:w-1/2 z-10 text-center md:text-left">
               <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight mb-4 leading-tight">Happy Hour<br className="hidden md:block" />Buy 1 Get 1 Free<br className="hidden md:block" />On All Coffees</h2>
               <p className="text-sm text-gray-500 mb-8 max-w-sm mx-auto md:mx-0">Everyday from 4:00 PM to 6:00 PM. Perfect for evening hangouts and bringing friends together.</p>
               <button className="px-8 py-3 bg-[#f5b742] text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-[#e0a638] transition-colors">Claim Offer</button>
            </div>
            <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
               <div className="w-[250px] h-[250px] md:w-[300px] md:h-[300px] rounded-full overflow-hidden border-[12px] border-[#fdf5e6] shadow-xl relative z-10">
                 <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=600" alt="Happy Hour" fill unoptimized className="object-cover" />
               </div>
               {/* Decorative circles */}
               <div className="absolute top-0 right-0 md:right-10 w-40 h-40 md:w-48 md:h-48 bg-[#f5b742]/15 rounded-full -z-10 translate-x-1/4 -translate-y-1/4"></div>
            </div>
         </motion.div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-24 bg-[#fcfbf7]">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex justify-between items-end mb-12">
             <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight">What Our Customer Says?</h2>
             <div className="hidden sm:flex space-x-2">
               <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#f5b742] hover:border-[#f5b742] transition-colors">
                 <ChevronLeft size={20} />
               </button>
               <button className="w-10 h-10 rounded-full bg-[#f5b742] flex items-center justify-center text-white hover:bg-[#e0a638] transition-colors">
                 <ChevronRight size={20} />
               </button>
             </div>
           </motion.div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1,2,3].map((item, idx) => (
                <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-[32px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100 text-left">
                   <p className="text-sm text-gray-500 font-sans leading-relaxed mb-8">
                     "This cafe is my absolute favorite spot. The coffee is rich, the pastries are always fresh, and the Wi-Fi is super fast. It's the perfect environment to relax or get some work done!"
                   </p>
                   <div className="flex items-center space-x-4">
                     <div className="w-12 h-12 rounded-full overflow-hidden relative">
                       <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Avatar" fill unoptimized className="object-cover" />
                     </div>
                     <div>
                       <h4 className="font-bold text-sm">Savannah Nguyen</h4>
                       <div className="flex space-x-0.5 mt-1">
                         {[1,2,3,4,5].map((star) => <Star key={star} size={10} className="fill-[#f5b742] text-[#f5b742]" />)}
                       </div>
                     </div>
                   </div>
                </motion.div>
              ))}
           </div>
         </div>
      </section>

      {/* Cafe Experience Gallery (Masonry style grid) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center border-t border-gray-100">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
           <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight mb-12">Experience Gallery</h2>
         </motion.div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:h-[500px]">
            <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden shadow-sm min-h-[250px] group">
               <Image src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800" alt="Gallery 1" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="col-span-2 relative rounded-3xl overflow-hidden shadow-sm min-h-[200px] group">
               <Image src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=800" alt="Gallery 2" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-sm min-h-[200px] group">
               <Image src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&q=80&w=400" alt="Gallery 3" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-sm min-h-[200px] group">
               <Image src="https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&q=80&w=400" alt="Gallery 4" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
         </div>
      </section>

          <CallToAction />
</div>
  );
}
