import { useEffect, useState } from 'react';
import { Star, ChevronDown, Play, X, Gift, ArrowRight } from 'lucide-react';
import { PROMO, isPromoActive } from '../data/promo';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';

const HeroSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  // Decided after mount so the static HTML and the visitor's date never disagree.
  const [isGiftPromoActive, setIsGiftPromoActive] = useState(false);
  useEffect(() => setIsGiftPromoActive(isPromoActive()), []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <motion.img
        src="/img/prakun-thai-massage-hamburg-behandlung.webp"
        srcSet="/img/prakun-thai-massage-hamburg-behandlung-800.webp 800w, /img/prakun-thai-massage-hamburg-behandlung.webp 1600w"
        sizes="100vw"
        alt="Thai-Massage – Prakun Thai Massage Hamburg"
        width={1600}
        height={1600}
        fetchPriority="high"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      
      {/* Animated Gradient Overlay */}
      <div className="absolute inset-0 bg-black/30" />


      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="max-w-xl lg:max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
          {/* Rating Badge - Glassmorphism */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-8 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg"
          >
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#C4A77D] text-[#C4A77D]" />
              ))}
            </div>
            <span className="text-white/60">|</span>
            <span className="text-sm text-white font-medium">4,7/5 · 1.000+ Bewertungen</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 tracking-tight"
          >
            <span className="block text-base md:text-lg font-semibold text-[#C4A77D] tracking-wide mb-3">Thai Massage Hamburg</span>Weil Sie mehr
            <br />
            verdienen{' '}
            <span className="italic font-light text-[#C4A77D]">als nur</span>
            <br />
            <span className="italic font-light text-[#C4A77D]">eine Pause.</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/80 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed"
          >
            Professionelle Thai-Massage im Herzen von Hamburg. 
            Massagen mit Wirkung seit 2012.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a href="/buchen/">
              <Button
                className="group relative overflow-hidden bg-[#7B2958] hover:bg-[#5C1E42] text-white text-base px-8 py-6 rounded-full font-medium transition-all duration-500 hover:shadow-2xl hover:shadow-[#7B2958]/40 hover:-translate-y-1"
              >
                <span className="relative z-10">Termin buchen</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Button>
            </a>
            <a href="/gutscheine/">
              <Button
                variant="outline"
                className="group border-[#C4A77D]/50 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-[#2B2B2B] text-base px-8 py-6 rounded-full font-medium transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
              >
                <Gift className="mr-2 h-5 w-5 text-[#C4A77D] transition-colors group-hover:text-[#7B2958]" aria-hidden="true" />
                Gutschein verschenken
              </Button>
            </a>
          </motion.div>

          {isGiftPromoActive && (
            <motion.a
              href={PROMO.href}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="group mt-5 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              <span className="hidden sm:inline text-[#C4A77D] font-semibold">Geschenk für Ihre Liebsten:</span>
              <span className="underline decoration-white/30 underline-offset-4 group-hover:decoration-white">
                {PROMO.titleShort} – {PROMO.detailShort}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </motion.a>
          )}
        </div>
      </div>

      {/* Floating Video Card - Bottom Right */}
      <motion.div
        initial={{ opacity: 0, y: 50, x: 50 }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 right-8 lg:bottom-16 lg:right-16 z-20 hidden md:block"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative group cursor-pointer"
          onClick={() => setIsVideoOpen(true)}
        >
          {/* Glassmorphism Card */}
          <div className="relative w-72 lg:w-80 rounded-2xl overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl shadow-black/20 transition-all duration-500 group-hover:scale-105 group-hover:shadow-3xl">
            {/* Video Thumbnail */}
            <div className="relative aspect-video">
              <img loading="lazy" decoding="async"
                src="https://img.youtube.com/vi/nqk8C9vqN_E/maxresdefault.jpg"
                alt="Studio Tour"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://img.youtube.com/vi/nqk8C9vqN_E/hqdefault.jpg';
                }}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:bg-white transition-colors"
                >
                  <Play className="h-6 w-6 text-[#7B2958] ml-1" fill="#7B2958" />
                </motion.div>
              </div>
            </div>
            
            {/* Decorative Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#7B2958]/20 to-[#C4A77D]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
          </div>
        </motion.div>
      </motion.div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src="https://www.youtube.com/embed/nqk8C9vqN_E?autoplay=1&start=2"
                title="Prakun Thai Massage Studio"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              
              {/* Close Button */}
              <button
                onClick={() => setIsVideoOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-xs uppercase tracking-widest">Entdecken</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;