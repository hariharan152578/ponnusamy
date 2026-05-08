"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import PageHero from "@/components/PageHero";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen pb-20 bg-background -mt-[76px]">
      <PageHero
        title="CONTACT US"
        subtitle="Get in touch"
        imageSrc="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center text-brand shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Location</h3>
                <p className="text-foreground-muted leading-relaxed">123 Culinary Avenue, Food District<br />City 45678, State, Country</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center text-brand shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Business Hours</h3>
                <p className="text-foreground-muted">Mon - Sun: 11:00 AM - 11:30 PM</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center text-brand shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Phone & Email</h3>
                <p className="text-foreground-muted mb-1">+1 (234) 567-8900</p>
                <p className="text-foreground-muted">info@ponnusamyhotel.com</p>
              </div>
            </div>

            <div className="p-6 bg-surface border border-surface-light rounded-lg">
              <h3 className="text-lg font-bold mb-4 flex items-center"><MessageCircle className="mr-2 text-[#25D366]" /> Chat on WhatsApp</h3>
              <p className="text-sm text-foreground-muted mb-4">For quick reservations and enquiries, message us directly.</p>
              <button className="px-6 py-3 bg-[#25D366] text-black font-bold uppercase tracking-wider text-sm rounded-md hover:bg-[#20b858] transition-colors">
                Start Chat
              </button>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface p-8 border border-surface-light"
          >
            <h2 className="text-2xl font-serif font-bold mb-6">Send a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground-muted mb-2">Name</label>
                <input type="text" className="w-full bg-background border border-surface-light px-4 py-3 text-foreground focus:outline-none focus:border-brand transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground-muted mb-2">Email Address</label>
                <input type="email" className="w-full bg-background border border-surface-light px-4 py-3 text-foreground focus:outline-none focus:border-brand transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground-muted mb-2">Subject</label>
                <input type="text" className="w-full bg-background border border-surface-light px-4 py-3 text-foreground focus:outline-none focus:border-brand transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground-muted mb-2">Message</label>
                <textarea rows={5} className="w-full bg-background border border-surface-light px-4 py-3 text-foreground focus:outline-none focus:border-brand transition-colors"></textarea>
              </div>
              <button type="submit" className="w-full bg-brand text-surface font-bold uppercase tracking-wider py-4 hover:bg-brand-light transition-colors">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map */}
        <div className="mt-20 h-96 md:h-[500px] bg-surface-light rounded-lg border border-surface-light overflow-hidden">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29743.887495189007!2d77.8704166!3d11.3693694!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba961978d411129%3A0x8e2205be9bbef6b0!2sTiruchengode%20Ponnusamy%20High%20Class%20Vegetarian%20Restaurant!5e1!3m2!1sen!2sin!4v1778265080872!5m2!1sen!2sin" 
            className="w-full h-full border-0"
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
