import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ShoppingBag, User, X } from 'lucide-react';
import { SWIRL_PRODUCTS } from '../data/swirlCatalog';
import { ShowcaseTheme, SwirlProduct } from '../types/swirl';

interface NavbarProps {
  activeTheme: ShowcaseTheme;
  cartCount: number;
  memberName: string | null;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
  onOpenSignIn: () => void;
  onSelectProduct: (product: SwirlProduct) => void;
  onScrollTo: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTheme,
  cartCount,
  memberName,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenSignIn,
  onSelectProduct,
  onScrollTo,
}) => {
  const [clockText, setClockText] = useState<string>('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours24 = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const suffix = now.getHours() >= 12 ? 'PM' : 'AM';
      setClockText(`${hours24}:${minutes} ${suffix}`);
    };
    updateClock();
    const interval = window.setInterval(updateClock, 15000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SWIRL_PRODUCTS.slice(0, 4);
    return SWIRL_PRODUCTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.tastingNotes.toLowerCase().includes(q) ||
        item.originTag.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const isDark = activeTheme === 'obsidian';

  const utilityBg = isDark
    ? 'bg-[#14110F]/85 text-[#B8ADA6] border-[#FBF9F5]/10'
    : activeTheme === 'oat'
      ? 'bg-[#E5D7C4]/80 text-[#4A403A] border-[#1A1412]/10'
      : 'bg-[#FBF9F5]/80 text-[#5C534E] border-[#1A1412]/10';

  const headerClasses = isDark
    ? 'bg-[#14110F]/75 text-[#FBF9F5] border-[#FBF9F5]/12'
    : activeTheme === 'oat'
      ? 'bg-[#E5D7C4]/75 text-[#1A1412] border-[#1A1412]/10'
      : 'bg-[#FBF9F5]/75 text-[#1A1412] border-[#1A1412]/10';

  const navLinkClasses = isDark
    ? 'text-[#FBF9F5]/85 hover:text-[#FBF9F5]'
    : 'text-[#1A1412]/80 hover:text-[#1A1412]';

  const underlineColor = isDark ? 'bg-[#D6C5B3]' : 'bg-[#1A1412]';

  const inputClasses = isDark
    ? 'bg-[#1F1A17]/90 border-[#FBF9F5]/20 text-[#FBF9F5] placeholder:text-[#B8ADA6]/70 focus:border-[#D6C5B3]'
    : 'bg-white/60 border-[#1A1412]/15 text-[#1A1412] placeholder:text-[#5C534E]/75 focus:border-[#1A1412]';

  return (
    <div className="fixed top-0 inset-x-0 z-40 transition-colors duration-500">
      {/* Top Utility Bar */}
      <div
        className={`backdrop-blur-md border-b transition-colors duration-500 ${utilityBg}`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-8 flex items-center justify-end gap-4 text-xs opacity-75">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex items-center gap-1.5 hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current rounded-sm"
          >
            {memberName ? (
              <>
                <User className="w-3 h-3" aria-hidden="true" />
                <span>{memberName}</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
          <span aria-hidden="true" className="opacity-40">
            |
          </span>
          <button
            type="button"
            onClick={() => onScrollTo('collection')}
            className="hover:opacity-100 transition-opacity whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current rounded-sm"
          >
            View Collection
          </button>
          <span aria-hidden="true" className="opacity-40">
            |
          </span>
          <span className="tabular-nums whitespace-nowrap shrink-0" aria-label="Atelier local time">
            {clockText || '14:32 PM'}
          </span>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header
        className={`backdrop-blur-md border-b transition-colors duration-500 ${headerClasses}`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Left: SWIRL uppercase serif logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('top');
            }}
            className="font-serif text-2xl font-semibold uppercase tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-sm"
          >
            SWIRL
          </a>

          {/* Center: Navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-sm font-medium"
          >
            {[
              { label: 'Collection', id: 'collection' },
              { label: 'Craft', id: 'craft' },
              { label: 'Ingredients', id: 'ingredients' },
              { label: 'Story', id: 'story' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onScrollTo(item.id)}
                className={`group relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current rounded-sm ${navLinkClasses}`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 bottom-0 h-[1px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ${underlineColor}`}
                />
              </button>
            ))}
          </nav>

          {/* Right: Pill search input + Shopping Cart icon with dynamic badge */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div ref={searchWrapperRef} className="relative hidden sm:block">
              <div className="relative flex items-center">
                <Search
                  className="w-3.5 h-3.5 absolute left-3.5 pointer-events-none opacity-65"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search Here"
                  aria-label="Search pastries and flavors"
                  className={`w-44 lg:w-56 h-9 pl-9 pr-7 rounded-full border text-xs transition-all duration-200 focus:outline-none ${inputClasses}`}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 p-0.5 opacity-60 hover:opacity-100 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Instant Search Results Popover */}
              {searchFocused && (
                <div
                  className={`absolute right-0 mt-2 w-80 rounded-xl border shadow-xl overflow-hidden z-50 transition-colors ${
                    isDark
                      ? 'bg-[#1D1815] border-[#FBF9F5]/15 text-[#FBF9F5]'
                      : 'bg-[#FBF9F5] border-[#1A1412]/12 text-[#1A1412]'
                  }`}
                >
                  <div className="px-3.5 py-2 border-b border-current/10 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] opacity-65">
                    <span>{searchQuery ? 'Matching Rolls' : 'Featured Editions'}</span>
                    <span className="tabular-nums">{searchResults.length}</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto swirl-scroll divide-y divide-current/8">
                    {searchResults.length === 0 ? (
                      <div className="px-4 py-6 text-xs text-center opacity-70">
                        No editions match &ldquo;{searchQuery}&rdquo;. Try cardamom, pistachio, or caramel.
                      </div>
                    ) : (
                      searchResults.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => {
                            setSearchFocused(false);
                            onSelectProduct(product);
                          }}
                          className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-current/5 transition-colors cursor-pointer"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            referrerPolicy="no-referrer"
                            className="w-11 h-11 rounded-lg object-cover shrink-0 bg-[#E5D7C4]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-medium truncate">{product.name}</p>
                            <p className="text-[11px] opacity-65 truncate">
                              {product.originTag}
                            </p>
                          </div>
                          <span className="text-xs font-medium tabular-nums shrink-0 opacity-85">
                            from ${28 + product.basePriceDelta}
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} items`}
              className={`relative h-10 px-3 rounded-full border inline-flex items-center gap-2 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current ${
                isDark
                  ? 'border-[#FBF9F5]/20 hover:bg-[#FBF9F5]/10 text-[#FBF9F5]'
                  : 'border-[#1A1412]/15 hover:bg-[#1A1412]/5 text-[#1A1412]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="text-xs font-medium tabular-nums whitespace-nowrap shrink-0">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
};
