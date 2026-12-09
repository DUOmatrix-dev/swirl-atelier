import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { BOX_SIZES, SWIRL_PRODUCTS } from '../data/swirlCatalog';
import { FlavorCategory, SwirlProduct } from '../types/swirl';

interface CollectionSectionProps {
  searchQuery: string;
  onClearSearch: () => void;
  onConfigureProduct: (product: SwirlProduct) => void;
  onQuickAddProduct: (product: SwirlProduct) => void;
}

type FilterOption = 'All' | FlavorCategory;

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  searchQuery,
  onClearSearch,
  onConfigureProduct,
  onQuickAddProduct,
}) => {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const defaultBox = BOX_SIZES[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SWIRL_PRODUCTS.filter((item) => {
      const matchesCategory = filter === 'All' || item.category === filter;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tastingNotes.toLowerCase().includes(q) ||
        item.originTag.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [filter, searchQuery]);

  return (
    <section id="collection" className="bg-[#FBF9F5] text-[#1A1412] py-24 lg:py-32 border-t border-[#1A1412]/8">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#1A1412]/10">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#5C534E] mb-4">
              Seasonal Bakery Editions
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.02] [text-wrap:balance]">
              Curated boxes baked to order each morning.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {searchQuery.trim() && (
              <button
                type="button"
                onClick={onClearSearch}
                className="text-xs text-[#5C534E] underline underline-offset-4 hover:text-[#1A1412] mr-2 cursor-pointer"
              >
                Clear search (&ldquo;{searchQuery}&rdquo;)
              </button>
            )}
            <div
              role="group"
              aria-label="Filter collection by flavor profile"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFE9DF]"
            >
              {(['All', 'Signature', 'Single-Origin'] as FilterOption[]).map((option) => {
                const active = filter === option;
                const label =
                  option === 'All'
                    ? 'All Editions'
                    : option === 'Signature'
                      ? 'Signature Glazed'
                      : 'Single-Origin';
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFilter(option)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1A1412] text-[#FBF9F5]'
                        : 'text-[#5C534E] hover:text-[#1A1412]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Column Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-serif text-2xl text-[#1A1412] mb-2">
              No matching pastry editions found
            </p>
            <p className="text-sm text-[#5C534E] mb-6">
              Adjust your search term or browse the complete morning collection.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('All');
                onClearSearch();
              }}
              className="px-6 py-3 rounded-full bg-[#1A1412] text-[#FBF9F5] text-xs font-medium cursor-pointer"
            >
              Reset View
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-12">
            {filteredProducts.map((product) => {
              const box4Price = defaultBox.price + product.basePriceDelta;
              const imgFailed = failedImages[product.id];

              return (
                <article
                  key={product.id}
                  className="group flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    {/* Neutral Product Image Container */}
                    <button
                      type="button"
                      onClick={() => onConfigureProduct(product)}
                      aria-label={`Configure ${product.name}`}
                      className="block w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#EFE8DC] mb-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1412]"
                    >
                      {!imgFailed ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${product.fallbackTone} flex flex-col items-center justify-center p-6 text-center`}
                        >
                          <span className="font-serif text-xl text-[#1A1412]">
                            {product.name}
                          </span>
                          <span className="text-xs text-[#5C534E] mt-1">
                            {product.originTag}
                          </span>
                        </div>
                      )}
                    </button>

                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5C534E] mb-2">
                      <span className="uppercase tracking-[0.14em]">
                        {product.subtitle}
                        {product.accentLabel ? ` · ${product.accentLabel}` : ''}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h3 className="font-serif text-2xl font-medium text-[#1A1412] leading-snug">
                        {product.name}
                      </h3>
                      <span className="text-sm font-medium text-[#1A1412] tabular-nums whitespace-nowrap shrink-0">
                        from ${box4Price}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#5C534E] mb-5">
                      {product.tastingNotes}
                    </p>
                  </div>

                  {/* Contiguous Action Row */}
                  <div className="pt-4 border-t border-[#1A1412]/10 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onConfigureProduct(product)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1A1412] hover:opacity-70 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Configure Box</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickAddProduct(product)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#1A1412]/20 hover:bg-[#1A1412] hover:text-[#FBF9F5] text-xs font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add Box of 4 · ${box4Price}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
