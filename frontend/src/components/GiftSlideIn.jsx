import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { PROMO, isPromoActive } from '../data/promo';
import { isMonthlyOfferActive, MONTHLY_OFFER_SEEN_KEY } from './MonthlyOfferPopup';

const SEEN_KEY = `giftSlideInSeen:${PROMO.id}`;
/** Open after scrolling past most of the first screen ... */
const SCROLL_TRIGGER_RATIO = 0.8;
/** ... or after this long on the page, whichever comes first. */
const TIME_TRIGGER_MS = 20000;
/** Pages where the voucher is already the subject, or where a sales card is out of place. */
const QUIET_PATHS = ['/gutscheine/', '/buchen/', '/impressum/', '/datenschutz/', '/agb/'];

const readSession = (key) => {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
};
const writeSession = (key) => {
  try {
    sessionStorage.setItem(key, '1');
  } catch {
    // Without storage the card may show again on the next page; acceptable.
  }
};

/** Something else needs the visitor's attention first: cookie banner or a modal. */
const isScreenBusy = () => {
  const banner = document.getElementById('cookie-banner');
  if (banner && !banner.hidden) return true;
  if (document.querySelector('[aria-modal="true"]')) return true;
  // On the homepage the monthly offer comes first; wait until it has been shown.
  const isHome = window.location.pathname === '/';
  return isHome && isMonthlyOfferActive() && !readSession(MONTHLY_OFFER_SEEN_KEY);
};

/**
 * Small, non-blocking gift card that slides in once per visit above the phone
 * button (bottom right). Closes with the X or Esc.
 */
const GiftSlideIn = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const isQuietPage = QUIET_PATHS.includes(window.location.pathname);
    if (!isPromoActive() || isQuietPage || readSession(SEEN_KEY)) return undefined;

    let hasTimeElapsed = false;
    const tryOpen = () => {
      const hasScrolled = window.scrollY > window.innerHeight * SCROLL_TRIGGER_RATIO;
      if ((!hasScrolled && !hasTimeElapsed) || isScreenBusy()) return;
      writeSession(SEEN_KEY);
      setIsOpen(true);
      cleanup();
    };
    const timer = setTimeout(() => {
      hasTimeElapsed = true;
      tryOpen();
    }, TIME_TRIGGER_MS);
    window.addEventListener('scroll', tryOpen, { passive: true });
    function cleanup() {
      clearTimeout(timer);
      window.removeEventListener('scroll', tryOpen);
    }
    return cleanup;
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          aria-labelledby="gift-slide-in-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed z-50 right-4 left-4 sm:left-auto sm:right-6 bottom-[104px] sm:w-[340px] overflow-hidden rounded-2xl bg-[#1f1419] text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] ring-1 ring-[#C4A77D]/25"
        >
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Hinweis schließen"
            className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur-sm transition-colors hover:bg-black/70 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative h-32 sm:h-36">
            <img
              src="/img/prakun-thai-massage-hamburg-behandlung-800.webp"
              alt=""
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[50%_30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1f1419] via-[#1f1419]/30 to-transparent" />
          </div>

          <div className="relative -mt-6 px-5 pb-5">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C4A77D]">
              Geschenk für Ihre Liebsten
            </p>
            <h2 id="gift-slide-in-title" className="mb-2 text-2xl font-bold leading-tight">
              {PROMO.title}
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-white/70">
              2 × 60 Min. Massage ab {PROMO.couplePrice} € – sofort per E-Mail, 3 Jahre gültig.
            </p>
            <a
              href={PROMO.href}
              onClick={() => setIsOpen(false)}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7B2958] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5C1E42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4A77D]"
            >
              Gutschein verschenken
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default GiftSlideIn;
