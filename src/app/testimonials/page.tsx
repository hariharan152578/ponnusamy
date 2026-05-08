"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import PageHero from "@/components/PageHero";
import CallToAction from "@/components/CallToAction";

export default function TestimonialsPage() {
  const reviews = [
    { name: "Arun Kumar", type: "Restaurant", text: "Best traditional food I've ever had. The signature Biryani is a must-try. The ambience is incredibly premium yet welcoming.", rating: 5 },
    { name: "Priya Sharma", type: "Wedding Catering", text: "They catered my wedding for 1000 guests. Flawless service, amazing food, and everything was perfectly on time.", rating: 5 },
    { name: "Rahul Verma", type: "Café", text: "Great place to hang out with friends. The coffee is amazing and the vibe is very chill.", rating: 4 },
    { name: "Sneha Reddy", type: "Corporate Event", text: "Very professional team. They handled our corporate lunch seamlessly. Highly recommended.", rating: 5 },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-background -mt-[76px]">
      <PageHero
        title="TESTIMONIALS"
        subtitle="Hear from our guests"
        imageSrc="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=2000"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-surface p-8 border border-surface-light relative"
            >
              <Quote size={48} className="absolute top-6 right-6 text-brand/10" />
              <div className="flex space-x-1 mb-4 text-brand">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-foreground-muted mb-6 italic leading-relaxed">"{review.text}"</p>
              <div>
                <h4 className="font-bold text-foreground">{review.name}</h4>
                <span className="text-sm text-brand">{review.type}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonials Placeholder */}
        <div className="mt-24">
          <h2 className="text-3xl font-serif font-bold text-center mb-10">Video Testimonials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="aspect-video bg-surface-light rounded-md flex items-center justify-center border border-surface-light">
                <span className="text-foreground-muted text-sm">Video Player Placeholder</span>
              </div>
            ))}
          </div>
        </div>
      </div>
          <CallToAction />
</div>
  );
}
