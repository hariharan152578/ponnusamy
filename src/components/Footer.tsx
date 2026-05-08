import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const Facebook = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const Instagram = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Twitter = ({ size = 20 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-surface-light pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-brand tracking-wider">
              PONNUSAMY
            </h2>
            <p className="text-foreground-muted text-sm leading-relaxed">
              Experience the finest traditional dining, premium catering, and majestic event halls.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-foreground-muted hover:text-brand transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-foreground-muted hover:text-brand transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-foreground-muted hover:text-brand transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-foreground-muted">
              <li><Link href="/about" className="hover:text-brand transition-colors">About Us</Link></li>
              <li><Link href="/restaurant" className="hover:text-brand transition-colors">Restaurant</Link></li>
              <li><Link href="/catering" className="hover:text-brand transition-colors">Catering Services</Link></li>
              <li><Link href="/hall" className="hover:text-brand transition-colors">Ceremony Hall</Link></li>
              <li><Link href="/gallery" className="hover:text-brand transition-colors">Gallery</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg text-foreground mb-4">Our Services</h3>
            <ul className="space-y-3 text-sm text-foreground-muted">
              <li><Link href="/cafe" className="hover:text-brand transition-colors">Café</Link></li>
              <li><Link href="/catering#wedding" className="hover:text-brand transition-colors">Wedding Catering</Link></li>
              <li><Link href="/catering#corporate" className="hover:text-brand transition-colors">Corporate Events</Link></li>
              <li><Link href="/blog" className="hover:text-brand transition-colors">Blog & News</Link></li>
              <li><Link href="/testimonials" className="hover:text-brand transition-colors">Testimonials</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm text-foreground-muted">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand shrink-0 mt-0.5" />
                <span>123 Culinary Avenue, Food District, City 45678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand shrink-0" />
                <span>+1 (234) 567-8900</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-brand shrink-0" />
                <span>info@ponnusamyhotel.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-surface-light text-center text-sm text-foreground-muted">
          <p>&copy; {new Date().getFullYear()} Ponnusamy Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
