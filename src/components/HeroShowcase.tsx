import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { STAGE_1_CAROUSEL, STAGE_IMAGES } from '../data/swirlCatalog';
import { ShowcaseTheme } from '../types/swirl';
import { HeroCanvasStage } from './HeroCanvasStage';

interface HeroShowcaseProps {
  onThemeChange: (theme: ShowcaseTheme) => void;
  onOpenShopModal: (productId?: string) => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  onThemeChange,
  onOpenShopModal,
}) => {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  // Interpolate full-bleed background seamlessly across Ivory -> Toasted Oat -> Obsidian
  const backgroundColor = useTransform(
    smoothProgress,
    [0, 0.28, 0.44, 0.68, 0.82, 1],
    ['#FBF9F5', '#FBF9F5', '#E5D7C4', '#E5D7C4', '#14110F', '#14110F']
  );

  // Track active theme so persistent navbar matches surface contrast
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.34) {
      onThemeChange('ivory');
    } else if (latest < 0.7) {
      onThemeChange('oat');
    } else {
      onThemeChange('obsidian');
    }
  });

  useEffect(() => {
    onThemeChange('ivory');
  }, [onThemeChange]);

  const handlePrev = () => {
    setCarouselIndex((prev) => (prev - 1 + STAGE_1_CAROUSEL.length) % STAGE_1_CAROUSEL.length);
  };

  const handleNext = () => {
    setCarouselIndex((prev) => (prev + 1) % STAGE_1_CAROUSEL.length);
  };

  const activeVariant = STAGE_1_CAROUSEL[carouselIndex] ?? STAGE_1_CAROUSEL[0];

  return (
    <motion.section
      id="top"
      ref={showcaseRef}
      style={{ backgroundColor }}
      className="relative w-full transition-colors"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: 3 Full-Viewport Editorial Stages */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Stage 1: Warm Ivory (#FBF9F5) */}
            <div className="min-h-screen flex flex-col justify-center pt-28 pb-16 lg:py-24">
              {/* Mobile Stage 1 Visual */}
              <div className="lg:hidden mb-8">
                <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden bg-[#EDE4D8] shadow-lg">
                  <img
                    src={activeVariant.image}
                    alt={activeVariant.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-3 top-1/2 -translate-y-1/2 flex justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous pastry preview"
                      className="w-11 h-11 rounded-full bg-[#FBF9F5]/90 text-[#1A1412] flex items-center justify-center shadow cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next pastry preview"
                      className="w-11 h-11 rounded-full bg-[#FBF9F5]/90 text-[#1A1412] flex items-center justify-center shadow cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-2 mt-4">
                  {STAGE_1_CAROUSEL.map((v, i) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setCarouselIndex(i)}
                      aria-label={`Select ${v.title}`}
                      className="p-1.5 cursor-pointer"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all ${
                          i === carouselIndex ? 'w-6 bg-[#1A1412]' : 'w-2 bg-[#1A1412]/25'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="max-w-xl">
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#5C534E] mb-5">
                  PREMIUM ARTISANAL SWIRL
                </p>
                <h1 className="font-serif text-5xl sm:text-6xl xl:text-[5.25rem] font-medium leading-[0.95] tracking-tight text-[#1A1412] [text-wrap:balance] mb-7">
                  THE PERFECT SWIRL.
                </h1>
                <p className="text-base sm:text-lg leading-relaxed text-[#5C534E] max-w-md mb-9">
                  Hand-rolled brioche dough layered with Korintje cinnamon and cultured butter,
                  baked to golden perfection.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenShopModal(activeVariant.productId)}
                    className="inline-flex items-center gap-3 bg-[#1A1412] text-[#FBF9F5] hover:bg-[#2E2521] px-8 py-4 rounded-full text-sm font-medium tracking-wide transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF9F5]"
                  >
                    <span>Shop now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#5C534E] tabular-nums">
                    Small-batch morning bake · From $28
                  </span>
                </div>
              </div>
            </div>

            {/* Stage 2: Toasted Oat (#E5D7C4) */}
            <div className="min-h-screen flex flex-col justify-center py-20 lg:py-24">
              {/* Mobile Stage 2 Visual */}
              <div className="lg:hidden mb-8">
                <div className="aspect-square max-w-md mx-auto rounded-2xl overflow-hidden bg-[#D9C7B0] shadow-lg">
                  <img
                    src={STAGE_IMAGES.vanillaGlaze}
                    alt="Warm Madagascar vanilla bean cream cheese icing poured over a cinnamon roll"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="max-w-xl">
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#4A403A] mb-5">
                  SMALL-BATCH GLAZE
                </p>
                <h2 className="font-serif text-5xl sm:text-6xl xl:text-[5.25rem] font-medium leading-[0.95] tracking-tight text-[#1A1412] [text-wrap:balance] mb-7">
                  LET IT FLOW.
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#4A403A] max-w-md mb-9">
                  Velvety Madagascar vanilla bean cream cheese icing poured warm over every spiral
                  for an indulgent melt.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenShopModal('classic-korintje')}
                    className="inline-flex items-center gap-3 bg-[#1A1412] text-[#FBF9F5] hover:bg-[#2E2521] px-8 py-4 rounded-full text-sm font-medium tracking-wide transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1412] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E5D7C4]"
                  >
                    <span>Shop now</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#4A403A]">
                    Steeped whole Bourbon vanilla pods
                  </span>
                </div>
              </div>
            </div>

            {/* Stage 3: Dark Roast Obsidian (#14110F) */}
            <div className="min-h-screen flex flex-col justify-center py-20 lg:py-24">
              {/* Mobile Stage 3 Visual */}
              <div className="lg:hidden mb-8">
                <div className="aspect-square max-w-md mx-auto rounded-2xl overflow-hidden bg-[#1F1A17] shadow-2xl">
                  <img
                    src={STAGE_IMAGES.keepsakeBox}
                    alt="Salted caramel and roasted Georgia pecan cinnamon rolls in luxury matte-black keepsake box"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="max-w-xl">
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#B8ADA6] mb-5">
                  LAYER 3 · FINISHING TOUCH
                </p>
                <h2 className="font-serif text-5xl sm:text-6xl xl:text-[5.25rem] font-medium leading-[0.95] tracking-tight text-[#FBF9F5] [text-wrap:balance] mb-7">
                  DRIZZLED TO PERFECTION.
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-[#B8ADA6] max-w-md mb-9">
                  Finished with salted amber caramel, roasted Georgia pecans, and presented in our
                  signature keepsake gift box.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenShopModal('caramel-pecan-reserve')}
                    className="inline-flex items-center gap-3 bg-[#D6C5B3] text-[#14110F] hover:bg-[#E7D8C7] px-8 py-4 rounded-full text-sm font-medium tracking-wide transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C5B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14110F]"
                  >
                    <span>Order Box</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#B8ADA6] tracking-wide">
                    Matte-black &amp; gold keepsake presentation
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop): Sticky Synchronized Canvas Stage */}
          <div className="hidden lg:flex lg:col-span-6 lg:sticky lg:top-0 lg:h-screen items-center justify-center pt-20 pb-8">
            <HeroCanvasStage
              scrollProgress={smoothProgress}
              activeCarouselIndex={carouselIndex}
              onPrevCarousel={handlePrev}
              onNextCarousel={handleNext}
              onSelectCarousel={setCarouselIndex}
              onInspectVariant={(productId) => onOpenShopModal(productId)}
            />
          </div>
        </div>
      </div>
    </motion.section>
  );
};
