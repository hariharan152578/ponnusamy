"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Star, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import CallToAction from "@/components/CallToAction";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const popularDishes = [
  { name: "Mutton Biryani", desc: "A type of food typically made from an unleavened dough.", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=300" },
  { name: "Chettinad Chicken", desc: "A type of food typically made from an unleavened dough.", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=400" },
  { name: "Prawn Ghee Roast", desc: "A type of food typically made from an unleavened dough.", img: "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&q=80&w=400" },
  { name: "Fish Meals", desc: "A type of food typically made from an unleavened dough.", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400" }
];

const menuPack = [
  { name: "Masala Dosa", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=300" },
  { name: "Rava Idli", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=300" },
  { name: "Pongal", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=300" },
  { name: "Bisi Bele Bath", img: "https://images.unsplash.com/photo-1626082896492-766af4eb6501?auto=format&fit=crop&q=80&w=300" },
  { name: "Mangalore Buns", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=300" },
  { name: "Kesari Bath", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=300" },
  { name: "Filter Coffee", img: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=300" },
  { name: "Vada Sambar", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=300" }
];

export default function RestaurantPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fcfbf7] -mt-[76px] text-gray-900 pb-20">
      
      {/* HERO SECTION */}
      <PageHero 
        title="AUTHENTIC FLAVOURS" 
        subtitle="Served Fresh" 
        imageSrc="https://images.unsplash.com/photo-1617692855027-33b14f061079?auto=format&fit=crop&q=80&w=2000"
      >
        <div className="w-full flex justify-center mt-8 space-x-4">
          <Link href="/menu" className="px-8 py-3 bg-[#f5b742] text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-[#e0a638] transition-colors">
            View Menu
          </Link>
          <Link href="/contact" className="px-8 py-3 bg-white text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-gray-50 transition-colors">
            Reserve Table
          </Link>
        </div>
      </PageHero>

      {/* Popular Dishes */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex justify-between items-end mb-12">
           <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight">Popular Dishes</h2>
           <div className="flex space-x-2">
             <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#f5b742] hover:border-[#f5b742] transition-colors">
               <ChevronLeft size={20} />
             </button>
             <button className="w-10 h-10 rounded-full bg-[#f5b742] flex items-center justify-center text-white hover:bg-[#e0a638] transition-colors">
               <ChevronRight size={20} />
             </button>
           </div>
         </motion.div>
         
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularDishes.map((item, idx) => (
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

      {/* We Are More Than Multiple Service */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
               <div className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] rounded-full bg-[#fdf5e6] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"></div>
               <div className="w-full h-[400px] sm:h-[500px] relative rounded-full overflow-hidden border-8 border-white shadow-xl">
                 <Image src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800" alt="Chef" fill unoptimized className="object-cover" />
               </div>
               {/* Decorative food circles */}
               <div className="absolute top-10 right-0 w-24 h-24 rounded-full border-4 border-white overflow-hidden shadow-lg"><Image src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=200" alt="Food" fill unoptimized className="object-cover" /></div>
               <div className="absolute bottom-20 left-0 w-20 h-20 rounded-full border-4 border-white overflow-hidden shadow-lg"><Image src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=200" alt="Food" fill unoptimized className="object-cover" /></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
               <h2 className="text-4xl md:text-5xl font-bold font-sans tracking-tight mb-6 leading-tight">We Are More Than<br />Multiple Service</h2>
               <p className="text-sm text-gray-500 leading-relaxed mb-8">
                 This is a type of restaurant which typically serves food and drinks, in addition to light refreshments such as baked goods or snacks. The term comes from the rench word meaning food.
               </p>
               <div className="grid grid-cols-2 gap-y-4 mb-8">
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Online Order</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Pre-Reservation</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> 24/7 Service</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Super Chefs</div>
                 <div className="flex items-center text-sm font-bold text-gray-700"><CheckCircle2 size={18} className="text-[#f5b742] mr-2" /> Clean Kitchen</div>
               </div>
               <button className="px-8 py-3 bg-[#f5b742] text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-[#e0a638] transition-colors">About Us</button>
            </motion.div>
         </div>
      </section>

      {/* Our Regular Menu Pack */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
           <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
             <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight mb-8">Our Regular Menu Pack</h2>
             <div className="flex flex-wrap justify-center gap-4 mb-16">
               <button className="px-6 py-2 bg-[#f5b742] text-black rounded-full text-xs font-bold shadow-sm">Special Foods</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Mexican</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Italian</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Japanese</button>
               <button className="px-6 py-2 border border-gray-200 text-gray-600 rounded-full text-xs font-bold hover:border-[#f5b742] transition-colors">Drinks</button>
             </div>
           </motion.div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuPack.map((item, idx) => (
                <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-[#fcfbf7] rounded-3xl p-6 border border-gray-100 text-center group hover:shadow-md transition-shadow">
                   <div className="w-28 h-28 mx-auto rounded-full overflow-hidden mb-4 relative group-hover:scale-105 transition-transform duration-500 shadow-sm border-2 border-white">
                     <Image src={item.img} alt={item.name} fill unoptimized className="object-cover" />
                   </div>
                   <h3 className="font-bold text-base mb-1 text-gray-800">{item.name}</h3>
                   <div className="flex justify-center space-x-1 mb-2">
                     {[1,2,3,4,5].map((star) => <Star key={star} size={10} className="fill-[#f5b742] text-[#f5b742]" />)}
                   </div>
                   <p className="text-[10px] text-gray-400 mb-4 line-clamp-2">A type of food typically made from an unleavened dough.</p>
                   <button className="px-4 py-1.5 bg-white border border-[#f5b742] text-[#f5b742] text-[10px] font-bold rounded-full hover:bg-[#f5b742] hover:text-white transition-colors">Add To Cart</button>
                </motion.div>
              ))}
           </div>
         </div>
      </section>

      {/* Reservation Banner */}
      <section className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-[#fdf5e6] rounded-[40px] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between border border-[#f5b742]/20">
            <div className="md:w-1/2 z-10 text-center md:text-left">
               <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight mb-4 leading-tight">Do You Have Any Dinner<br className="hidden md:block" />Plan Today? Reserve<br className="hidden md:block" />Your Table</h2>
               <p className="text-sm text-gray-500 mb-8 max-w-sm mx-auto md:mx-0">Make online reservations, read restaurant reviews from diners, and earn points towards free meals.</p>
               <button className="px-8 py-3 bg-[#f5b742] text-black font-bold text-xs tracking-widest uppercase rounded-full shadow-md hover:bg-[#e0a638] transition-colors">Make Reservation</button>
            </div>
            <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
               <div className="w-[250px] h-[250px] md:w-[300px] md:h-[300px] rounded-full overflow-hidden border-[12px] border-white shadow-xl relative z-10">
                 <Image src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=300" alt="Reservation Plate" fill unoptimized className="object-cover" />
               </div>
               {/* Decorative circles */}
               <div className="absolute top-0 right-0 md:right-10 w-40 h-40 md:w-48 md:h-48 bg-[#f5b742]/15 rounded-full  translate-x-1/4 -translate-y-1/4"></div>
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
                     "This place is great! Atmosphere is chill and cool but the staff is also really friendly. They know what they're doing and what they're talking about, and you can tell making the customers happy is their main priority."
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

      {/* Meet Our Chefs */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
           <div className="flex justify-between items-end mb-12">
             <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight text-left">Meet Our Chefs</h2>
             <div className="hidden sm:flex space-x-2">
               <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-[#f5b742] hover:border-[#f5b742] transition-colors">
                 <ChevronLeft size={20} />
               </button>
               <button className="w-10 h-10 rounded-full bg-[#f5b742] flex items-center justify-center text-white hover:bg-[#e0a638] transition-colors">
                 <ChevronRight size={20} />
               </button>
             </div>
           </div>
         </motion.div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Savannah Nguyen", img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400" },
              { name: "Esther Howard", img: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=400" },
              { name: "Marvin McKinney", img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=400" },
              { name: "Albert Flores", img: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?auto=format&fit=crop&q=80&w=400" }
            ].map((chef, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-[32px] p-4 shadow-sm border border-gray-100 group">
                 <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden mb-4 bg-gray-50">
                   <Image src={chef.img} alt={chef.name} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-500" />
                 </div>
                 <h3 className="font-bold text-sm mb-1">{chef.name}</h3>
                 <p className="text-[10px] text-gray-400 pb-2">Head Chef</p>
              </motion.div>
            ))}
         </div>
      </section>
      {/* Restaurant Experience Gallery (Masonry style grid) */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center border-t border-gray-100">
         <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
           <h2 className="text-3xl md:text-4xl font-bold font-sans tracking-tight mb-12">Experience Gallery</h2>
         </motion.div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:h-[500px]">
            <div className="col-span-2 row-span-2 relative rounded-3xl overflow-hidden shadow-sm min-h-[250px] group">
               <Image src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" alt="Gallery 1" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="col-span-2 relative rounded-3xl overflow-hidden shadow-sm min-h-[200px] group">
               <Image src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800" alt="Gallery 2" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-sm min-h-[200px] group">
               <Image src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400" alt="Gallery 3" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-sm min-h-[200px] group">
               <Image src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400" alt="Gallery 4" fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
         </div>
      </section>

          <CallToAction />
</div>
  );
}
