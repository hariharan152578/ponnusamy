import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-24 bg-[#1a1a1a] text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-light mb-6 tracking-wide">Ready to Experience Ponnusamy Hotel?</h2>
        <p className="text-sm md:text-base text-gray-400 mb-10 max-w-2xl mx-auto font-sans leading-relaxed">
          Whether you're planning an intimate dinner, a grand celebration, or just looking for a cozy spot to grab coffee, we're ready to welcome you with unparalleled hospitality.
        </p>
        <Link href="/contact" className="inline-flex items-center px-10 py-4 bg-[#b5835a] text-white font-bold text-xs tracking-widest uppercase rounded-full shadow-lg hover:bg-[#8f6340] transition-colors duration-300 group">
          Contact Us Today
          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
