"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle, Navigation } from "lucide-react";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Restaurant", path: "/restaurant" },
  { name: "Cafe", path: "/cafe" },
  { name: "Catering", path: "/catering" },
  { name: "Hall", path: "/hall" },
  { name: "Gallery", path: "/gallery" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed w-full z-50 top-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-full px-6 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-surface-light flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 flex items-center">
          <span className="font-serif text-xl font-bold tracking-widest text-brand uppercase">
            Ponnusamy
          </span>
        </Link>

        {/* Desktop Menu - Pill style */}
        <div className="hidden md:flex space-x-1 items-center bg-background rounded-full p-1 border border-surface-light/50">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`px-5 py-2 rounded-full text-[11px] font-bold tracking-widest uppercase transition-all duration-300 ${
                pathname === link.path 
                  ? "bg-white text-brand shadow-sm" 
                  : "text-foreground-muted hover:text-brand"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center space-x-3">
          <div className="text-sm font-semibold text-foreground-muted mr-2">
            +1 (234) 567-8900
          </div>
          {/* <div className="flex space-x-2 text-brand">
            <a href="#" className="w-8 h-8 rounded-full bg-brand/5 flex items-center justify-center hover:bg-brand/10 transition-colors">
              <MessageCircle size={14} />
            </a>
            <a href="#" className="w-8 h-8 rounded-full bg-brand/5 flex items-center justify-center hover:bg-brand/10 transition-colors">
              <Navigation size={14} />
            </a>
          </div> */}
          <Link href="/contact" className="px-6 py-2.5 bg-brand text-white rounded-full text-[11px] font-bold tracking-widest uppercase hover:bg-brand-light transition-colors ml-2">
            Book Now
          </Link>
          <button className="w-10 h-10 rounded-full border border-surface-light flex items-center justify-center text-foreground hover:bg-surface-light transition-colors ml-2">
            <Menu size={16} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-foreground p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-20 left-4 right-4 bg-white shadow-xl rounded-2xl border border-surface-light overflow-hidden lg:hidden"
          >
            <div className="p-4 flex flex-col space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-bold tracking-wide uppercase transition-colors ${
                    pathname === link.path ? "bg-brand/10 text-brand" : "text-foreground-muted hover:bg-surface"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 text-center px-4 py-4 bg-brand text-white rounded-xl text-sm font-bold tracking-wide uppercase"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
