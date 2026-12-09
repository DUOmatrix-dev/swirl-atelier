import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INGREDIENT_LEDGER, STAGE_IMAGES } from '../data/swirlCatalog';

interface CraftAndIngredientsProps {
  onOpenShopModal: (productId?: string) => void;
}

export const CraftAndIngredients: React.FC<CraftAndIngredientsProps> = ({
  onOpenShopModal,
}) => {
  const [craftImgFailed, setCraftImgFailed] = useState(false);

  return (
    <section
      id="craft"
      className="bg-[#E5D7C4] text-[#1A1412] py-24 lg:py-32 border-t border-[#1A1412]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Story & Craftsmanship 2-Column Editorial Spread */}
        <div
          id="story"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch pb-20 border-b border-[#1A1412]/12"
        >
          <div className="lg:col-span-6">
            <div className="h-full min-h-[360px] lg:min-h-[520px] rounded-2xl overflow-hidden bg-[#D5C3AA]">
              {!craftImgFailed ? (
                <img
                  src={STAGE_IMAGES.craftAtelier}
                  alt="Artisan baker laminating golden brioche dough with Korintje cinnamon on marble slab"
                  referrerPolicy="no-referrer"
                  onError={() => setCraftImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#D6C5B3] to-[#B89F82] flex items-center justify-center p-8 text-center">
                  <span className="font-serif text-2xl text-[#1A1412]">
                    SWIRL Bakery Atelier · Morning Lamination
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#4A403A] mb-4">
                The Atelier Story · 72-Hour Cadence
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.02] tracking-tight [text-wrap:balance] mb-6">
                Patience folded into twenty-seven layers.
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#4A403A] max-w-xl mb-6">
                Every SWIRL batch begins three days before it reaches your table. Our wild-yeast
                levain brioche rests cold for 72 hours before being sheeted on chilled marble with
                cultured Normandy butter and freshly milled Korintje cassia.
              </p>
              <p className="text-base leading-relaxed text-[#4A403A] max-w-xl mb-10">
                Drawn from the hearth at dawn, each tray is hand-glazed while still steaming so the
                Madagascar vanilla cream cheese seeps into the outer spiral without losing the crisp
                caramelized base.
              </p>
            </div>

            <div>
              {/* 3-Column Bake Cadence Strip */}
              <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#1A1412]/12 mb-8">
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-medium tabular-nums">
                    72 hrs
                  </p>
                  <p className="text-xs text-[#4A403A] mt-1">Cold Dough Rest</p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-medium tabular-nums">
                    27
                  </p>
                  <p className="text-xs text-[#4A403A] mt-1">Butter-Cinnamon Folds</p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-medium tabular-nums">
                    195°C
                  </p>
                  <p className="text-xs text-[#4A403A] mt-1">Stone Hearth Bake</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenShopModal('atelier-tasting-flight')}
                className="inline-flex items-center gap-3 bg-[#1A1412] text-[#FBF9F5] hover:bg-[#2E2521] px-7 py-3.5 rounded-full text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Reserve Morning Batch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Ingredients Provenance Ledger */}
        <div id="ingredients" className="pt-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#4A403A] mb-3">
                Single-Origin Provenance
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight [text-wrap:balance]">
                Four uncompromised ingredients.
              </h3>
            </div>
            <p className="text-sm text-[#4A403A] max-w-md">
              Zero artificial extracts, commercial dough conditioners, or refined palm shortenings.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {INGREDIENT_LEDGER.map((item) => (
              <div
                key={item.index}
                className="pt-6 border-t border-[#1A1412]/15 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#4A403A] mb-3">
                    <span className="tabular-nums font-medium">{item.index}.</span>
                    <span>{item.origin}</span>
                  </div>
                  <h4 className="font-serif text-2xl font-medium text-[#1A1412] mb-3">
                    {item.name}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#4A403A]">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
