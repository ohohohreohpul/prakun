import { useEffect, useState } from 'react';
import { Clock, Gift, X, ArrowRight } from 'lucide-react';
import { currentSpecialHours, formatSpecialHoursShort } from '../data/specialHours';
import { PROMO, PROMO_BAR_HEIGHT } from '../data/promo';

/**
 * Slim campaign bar above the header. Sits in the normal page flow, so it
 * scrolls away; the fixed header is offset by the parent (Header).
 * @param {{ onClose: () => void }} props
 */
const PromoBar = ({ onClose }) => {
  // Around a holiday the bar announces the special opening hours first (all screen sizes).
  const [holiday, setHoliday] = useState(null);
  useEffect(() => {
    const [entry] = currentSpecialHours();
    if (entry) setHoliday(entry);
  }, []);

  return (
  <div
    role="region"
    aria-label={holiday ? 'Öffnungszeiten' : 'Aktuelles Angebot'}
    style={{ height: PROMO_BAR_HEIGHT }}
    className="relative z-[60] flex items-center bg-gradient-to-r from-[#5C1E42] via-[#7B2958] to-[#5C1E42] text-white border-b border-[#C4A77D]/40"
  >
    <a
      href={PROMO.href}
      className="group flex-1 h-full flex items-center justify-center gap-2 sm:gap-3 px-10 text-[13px] sm:text-sm min-w-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#C4A77D]"
    >
      {holiday ? (
        <>
          <Clock className="h-4 w-4 shrink-0 text-[#C4A77D]" aria-hidden="true" />
          <span className="font-semibold whitespace-nowrap">{formatSpecialHoursShort(holiday)} geöffnet</span>
          <span className="hidden sm:inline h-1 w-1 rounded-full bg-[#C4A77D]/70" aria-hidden="true" />
          <span className="hidden sm:inline text-white/75 truncate">Last-Minute: {PROMO.detail}</span>
        </>
      ) : (
      <>
      <Gift className="h-4 w-4 shrink-0 text-[#C4A77D]" aria-hidden="true" />
      <span className="hidden md:inline text-[#C4A77D] text-xs font-semibold uppercase tracking-[0.18em]">
        {PROMO.eyebrow}
      </span>
      <span className="hidden md:inline h-1 w-1 rounded-full bg-[#C4A77D]/70" aria-hidden="true" />
      <span className="hidden sm:inline font-semibold truncate">{PROMO.title}</span>
      <span className="sm:hidden font-semibold whitespace-nowrap">{PROMO.titleShort}:</span>
      <span className="hidden sm:inline text-white/75 truncate">{PROMO.detail}</span>
      <span className="sm:hidden text-white/75 whitespace-nowrap">{PROMO.detailShort}</span>
      <span className="hidden lg:inline-flex items-center gap-1 ml-1 rounded-full bg-white/10 border border-white/20 px-3 py-0.5 text-xs font-semibold transition-colors group-hover:bg-white group-hover:text-[#7B2958]">
        {PROMO.ctaLabel}
        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
      </>
      )}
    </a>
    <button
      type="button"
      onClick={onClose}
      aria-label="Angebot ausblenden"
      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
    >
      <X className="h-4 w-4" />
    </button>
  </div>
  );
};

export default PromoBar;
