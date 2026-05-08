"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User } from "lucide-react";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

export default function BlogPage() {
  const posts = [
    { 
      title: "The Secret to Perfect Chettinad Spices", 
      category: "Culinary Secrets", 
      date: "May 15, 2026", 
      author: "Head Chef",
      excerpt: "Discover the rich history and meticulous preparation behind the signature spices that make our traditional dishes unforgettable. From sourcing to roasting, we reveal what makes our flavors completely unique.",
      img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800",
      featured: true
    },
    { 
      title: "Top 5 Catering Trends for 2026 Weddings", 
      category: "Catering", 
      date: "May 10, 2026", 
      author: "Event Team",
      excerpt: "Planning a wedding? Discover why choosing the right catering style, from live counters to traditional sit-downs, makes all the difference.",
      img: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=600" 
    },
    { 
      title: "Event Planning 101: Hall Booking Tips", 
      category: "Events", 
      date: "April 15, 2026", 
      author: "Event Team",
      excerpt: "Top 5 things to consider before booking a ceremony hall for your next big event to ensure a seamless and majestic experience for your guests.",
      img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600" 
    },
    { 
      title: "Festival Special Menus at Ponnusamy", 
      category: "Promotions", 
      date: "March 30, 2026", 
      author: "Management",
      excerpt: "Join us this festive season and indulge in our specially curated authentic meals featuring generational recipes and premium sweets.",
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=2000" 
    },
  ];

  const featuredPost = posts.find(p => p.featured);
  const regularPosts = posts.filter(p => !p.featured);

  return (
    <div className="flex flex-col min-h-screen bg-[#fcfbf7] -mt-[76px]">
      <PageHero
        title="BLOG & NEWS"
        subtitle="Stories, tips & updates"
        imageSrc="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=2000"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-20 mb-32">
        
        {/* Featured Post */}
        {featuredPost && (
          <motion.article 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-shadow duration-500 mb-20"
          >
            <div className="lg:w-1/2 relative h-[350px] lg:h-auto overflow-hidden">
              <Image 
                src={featuredPost.img} 
                alt={featuredPost.title} 
                fill 
                unoptimized 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase text-gray-900 border border-gray-100 shadow-sm">
                Featured Story
              </div>
            </div>
            
            <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
              <div className="flex items-center space-x-6 mb-6 text-xs text-gray-500 font-medium">
                <span className="flex items-center"><Calendar size={14} className="mr-2 text-[#f5b742]" /> {featuredPost.date}</span>
                <span className="flex items-center"><User size={14} className="mr-2 text-[#f5b742]" /> {featuredPost.author}</span>
              </div>
              
              <h3 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight group-hover:text-[#b5835a] transition-colors duration-300">
                {featuredPost.title}
              </h3>
              
              <p className="text-gray-600 mb-10 text-sm md:text-base leading-relaxed">
                {featuredPost.excerpt}
              </p>
              
              <Link href="#" className="inline-flex items-center px-8 py-3 bg-[#1a1a1a] text-white text-xs font-bold tracking-widest uppercase rounded-full hover:bg-[#b5835a] transition-colors self-start shadow-md group-hover:shadow-lg">
                Read Article <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </motion.article>
        )}

        {/* Regular Posts Grid */}
        <div className="mb-12">
          <h3 className="text-2xl font-sans font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">Latest Articles</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, idx) => (
            <motion.article 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white rounded-[32px] border border-gray-100 hover:border-[#f5b742]/30 transition-all overflow-hidden flex flex-col group hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image 
                  src={post.img} 
                  alt={post.title} 
                  fill 
                  unoptimized 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 bg-white/95 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase text-[#b5835a] shadow-sm">
                  {post.category}
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-4 text-[11px] text-gray-500 font-medium">
                  <span className="flex items-center"><Calendar size={12} className="mr-1.5 text-[#f5b742]" /> {post.date}</span>
                  <span className="flex items-center"><User size={12} className="mr-1.5 text-[#f5b742]" /> {post.author}</span>
                </div>
                
                <h3 className="text-xl font-bold font-serif mb-3 text-gray-900 group-hover:text-[#b5835a] transition-colors leading-snug">
                  {post.title}
                </h3>
                
                <p className="text-sm text-gray-500 mb-8 flex-grow leading-relaxed">
                  {post.excerpt}
                </p>
                
                <Link href="#" className="inline-flex items-center text-xs font-bold tracking-widest uppercase text-gray-900 group-hover:text-[#b5835a] transition-colors mt-auto">
                  Read More <ArrowRight size={14} className="ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      
      <CallToAction />
    </div>
  );
}
