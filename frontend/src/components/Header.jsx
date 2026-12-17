import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { servicesDetailed, serviceCategories } from '../data/mockData';
import PromoBar from './PromoBar';
import { PROMO, PROMO_BAR_HEIGHT, isPromoActive } from '../data/promo';

const PROMO_DISMISSED_KEY = `promoDismissed:${PROMO.id}`;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isPromoVisible, setIsPromoVisible] = useState(isPromoActive());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isResourcesOpen, setIsResourcesOpen] = useState(false);
  const megaMenuTimeoutRef = useRef(null);
  const resourcesTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Re-check at runtime: the page may be older than the promo end date, or the visitor closed the bar.
    if (!isPromoActive() || sessionStorage.getItem(PROMO_DISMISSED_KEY)) setIsPromoVisible(false);
  }, []);

  const closePromo = () => {
    sessionStorage.setItem(PROMO_DISMISSED_KEY, '1');
    setIsPromoVisible(false);
  };

  // The bar sits in the page flow; keep the fixed header just below it until it has scrolled away.
  const headerTop = isPromoVisible ? Math.max(0, PROMO_BAR_HEIGHT - scrollY) : 0;

  const handleMegaMenuEnter = () => {
    if (megaMenuTimeoutRef.current) clearTimeout(megaMenuTimeoutRef.current);
    setIsResourcesOpen(false);
    setIsMegaMenuOpen(true);
  };

  const handleMegaMenuLeave = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setIsMegaMenuOpen(false);
    }, 150);
  };

  const handleResourcesEnter = () => {
    if (resourcesTimeoutRef.current) clearTimeout(resourcesTimeoutRef.current);
    setIsMegaMenuOpen(false);
    setIsResourcesOpen(true);
  };

  const handleResourcesLeave = () => {
    resourcesTimeoutRef.current = setTimeout(() => {
      setIsResourcesOpen(false);
    }, 150);
  };

  const textColorClass = isScrolled || isMegaMenuOpen || isResourcesOpen 
    ? 'text-white' 
    : 'text-white';

  return (
    <>
    {isPromoVisible && <PromoBar onClose={closePromo} />}
    <motion.header
      style={{ top: headerTop }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        isScrolled || isMegaMenuOpen || isResourcesOpen
          ? 'bg-[#1a1a1a]/95 backdrop-blur-xl shadow-lg shadow-black/20 border-b border-[#C4A77D]/50' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex lg:grid lg:grid-cols-3 items-center justify-between h-16 md:h-20">
          {/* Left Navigation - Desktop only */}
          <nav className="hidden lg:flex items-center space-x-8">
            {/* Mega Menu Trigger - Leistungen */}
            <div
              className="relative"
              onMouseEnter={handleMegaMenuEnter}
              onMouseLeave={handleMegaMenuLeave}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-all duration-300 hover:text-[#7B2958] ${textColorClass}`}
              >
                Leistungen
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>
            
            {/* Ressourcen Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleResourcesEnter}
              onMouseLeave={handleResourcesLeave}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-all duration-300 hover:text-[#7B2958] ${textColorClass}`}
              >
                Ressourcen
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isResourcesOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Ressourcen Dropdown Menu */}
              <AnimatePresence>
                {isResourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-[#1a1a1a]/95 backdrop-blur-xl rounded-xl shadow-xl shadow-black/20 border border-[#C4A77D]/30 overflow-hidden"
                    onMouseEnter={handleResourcesEnter}
                    onMouseLeave={handleResourcesLeave}
                  >
                    <div className="py-2">
                      <a
                        href="/ueber-uns/"
                        className="flex items-center gap-3 px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                        onClick={() => setIsResourcesOpen(false)}
                      >
                        Über uns
                      </a>
                      <a
                        href="/blog/"
                        className="flex items-center gap-3 px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                        onClick={() => setIsResourcesOpen(false)}
                      >
                        Ratgeber
                      </a>
                      <a
                        href="/kontakt/"
                        className="flex items-center gap-3 px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                        onClick={() => setIsResourcesOpen(false)}
                      >
                        Kontakt
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* Centered Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="lg:flex lg:justify-center"
          >
            <a href="/" className="flex items-center">
              <img width="500" height="113" decoding="async"
                src="/img/prakun-logo.webp"
                alt="Prakun Thai Massage"
                className="h-9 md:h-10 w-auto transition-all duration-300 brightness-0 invert"
              />
            </a>
          </motion.div>

          {/* Right Navigation - Buttons (Desktop) & Mobile Menu Button */}
          <div className="flex items-center gap-3 justify-end">
            {/* Desktop Buttons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden lg:block"
            >
              <a 
                href="https://shop.prakunthaimassage.de/hamburg" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  className="text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 border-white/50 text-white hover:bg-white hover:text-[#2B2B2B] hover:border-white"
                >
                  Gutscheine
                </Button>
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="hidden lg:block"
            >
              <a href="/buchen/">
                <Button
                  className="relative overflow-hidden bg-[#7B2958] hover:bg-[#5C1E42] text-white text-sm px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#7B2958]/30 hover:-translate-y-0.5"
                >
                  <span className="relative z-10">Termin buchen</span>
                </Button>
              </a>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-2 rounded-full transition-colors text-white hover:bg-white/10"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mega Menu */}
      <AnimatePresence>
        {isMegaMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 bg-[#1a1a1a]/95 backdrop-blur-xl border-b border-[#C4A77D]/30 shadow-2xl shadow-black/30"
            onMouseEnter={handleMegaMenuEnter}
            onMouseLeave={handleMegaMenuLeave}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="grid grid-cols-4 gap-8">
                {/* Wellness Massage */}
                <div>
                  <h3 className="text-sm font-bold text-[#C4A77D] uppercase tracking-wider mb-4">
                    Wellness Massage
                  </h3>
                  <ul className="space-y-2">
                    {serviceCategories.wellness.services.map((serviceId) => {
                      const service = servicesDetailed[serviceId];
                      if (!service) return null;
                      return (
                        <li key={serviceId}>
                          <a
                            href={`/massage/${service.slug}/`}
                            className="group flex items-center justify-between py-1.5 text-white/70 hover:text-white transition-colors"
                            onClick={() => setIsMegaMenuOpen(false)}
                          >
                            <span className="text-sm">{service.title}</span>
                            <span className="text-xs text-white/50 group-hover:text-[#C4A77D]">
                              ab {service.priceFrom}€
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Thai Massage */}
                <div>
                  <h3 className="text-sm font-bold text-[#C4A77D] uppercase tracking-wider mb-4">
                    Thailändische Massage
                  </h3>
                  <ul className="space-y-2">
                    {serviceCategories.thai.services.map((serviceId) => {
                      const service = servicesDetailed[serviceId];
                      if (!service) return null;
                      return (
                        <li key={serviceId}>
                          <a
                            href={`/massage/${service.slug}/`}
                            className="group flex items-center justify-between py-1.5 text-white/70 hover:text-white transition-colors"
                            onClick={() => setIsMegaMenuOpen(false)}
                          >
                            <span className="text-sm flex items-center gap-2">
                              {service.title}
                              {service.isNew && (
                                <span className="text-[10px] bg-[#7B2958] text-white px-1.5 py-0.5 rounded-full">NEU</span>
                              )}
                            </span>
                            <span className="text-xs text-white/50 group-hover:text-[#C4A77D]">
                              ab {service.priceFrom}€
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Ayurveda */}
                <div>
                  <h3 className="text-sm font-bold text-[#C4A77D] uppercase tracking-wider mb-4">
                    Ayurveda Massage
                  </h3>
                  <ul className="space-y-2">
                    {serviceCategories.ayurveda.services.map((serviceId) => {
                      const service = servicesDetailed[serviceId];
                      if (!service) return null;
                      return (
                        <li key={serviceId}>
                          <a
                            href={`/massage/${service.slug}/`}
                            className="group flex items-center justify-between py-1.5 text-white/70 hover:text-white transition-colors"
                            onClick={() => setIsMegaMenuOpen(false)}
                          >
                            <span className="text-sm">{service.title}</span>
                            <span className="text-xs text-white/50 group-hover:text-[#C4A77D]">
                              ab {service.priceFrom}€
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Featured Service / CTA */}
                <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                  <div className="relative rounded-xl overflow-hidden mb-4 aspect-[4/3]">
                    <img loading="lazy" decoding="async"
                      src="/img/service-hot-stone-massage-800.webp"
                      alt="Hot Stone Massage bei Prakun Thai Massage Hamburg"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <div className="absolute inset-0 flex items-end p-4">
                      <div>
                        <span className="text-[#C4A77D] text-xs font-medium">BELIEBT</span>
                        <h4 className="text-white font-bold">Hot Stone Massage</h4>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-white/60 mb-4">
                    Tiefenwärme durch Lavasteine für maximale Entspannung.
                  </p>
                  <a
                    href="/massage/hot-stone-massage/"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#C4A77D] hover:text-white hover:gap-3 transition-all"
                    onClick={() => setIsMegaMenuOpen(false)}
                  >
                    Mehr erfahren <ChevronRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                <a
                  href="/leistungen/"
                  className="text-sm font-medium text-[#C4A77D] hover:text-white transition-colors"
                  onClick={() => setIsMegaMenuOpen(false)}
                >
                  Alle Leistungen ansehen →
                </a>
                <div className="flex items-center gap-6">
                  <span className="text-sm text-white/50">Fragen? Rufen Sie uns an:</span>
                  <a href="tel:04022697033" className="text-sm font-medium text-white hover:text-[#C4A77D] transition-colors">
                    040 22697033
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-white/20 max-h-[80vh] overflow-y-auto"
          >
            <div className="px-4 py-6 space-y-6">
              {/* Service Categories */}
              <div>
                <h3 className="text-xs font-bold text-[#7B2958] uppercase tracking-wider mb-3">Leistungen</h3>
                <div className="space-y-2">
                  {Object.values(servicesDetailed).slice(0, 8).map((service) => (
                    <a
                      key={service.id}
                      href={`/massage/${service.slug}/`}
                      className="flex items-center justify-between py-2 text-[#2B2B2B] hover:text-[#7B2958] transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-sm">{service.title}</span>
                      <span className="text-xs text-[#666666]">ab {service.priceFrom}€</span>
                    </a>
                  ))}
                </div>
              </div>

              <hr className="border-[#E5E2DD]" />

              {/* Ressourcen */}
              <div>
                <h3 className="text-xs font-bold text-[#7B2958] uppercase tracking-wider mb-3">Ressourcen</h3>
                <a
                  href="/ueber-uns/"
                  className="block text-[#2B2B2B] font-medium py-2 hover:text-[#7B2958] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Über uns
                </a>
                <a
                  href="/blog/"
                  className="block text-[#2B2B2B] font-medium py-2 hover:text-[#7B2958] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Ratgeber
                </a>
                <a
                  href="/kontakt/"
                  className="block text-[#2B2B2B] font-medium py-2 hover:text-[#7B2958] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Kontakt
                </a>
              </div>

              <hr className="border-[#E5E2DD]" />

              {/* Buttons */}
              <div className="flex gap-3">
                <a 
                  href="https://shop.prakunthaimassage.de/hamburg" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button variant="outline" className="w-full border-[#2B2B2B] text-[#2B2B2B] hover:bg-[#2B2B2B] hover:text-white rounded-full">
                    Gutscheine
                  </Button>
                </a>
                <a href="/buchen/" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full bg-[#7B2958] hover:bg-[#5C1E42] text-white rounded-full">
                    Termin buchen
                  </Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
    </>
  );
};

export default Header;
