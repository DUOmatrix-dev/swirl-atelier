import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  onScrollTo: (sectionId: string) => void;
  onOpenShopModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollTo, onOpenShopModal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#14110F] text-[#FBF9F5] pt-20 pb-16 border-t border-[#FBF9F5]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#FBF9F5]/12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('top');
              }}
              className="font-serif text-3xl font-semibold uppercase tracking-tight text-[#FBF9F5]"
            >
              SWIRL
            </a>
            <p className="text-sm leading-relaxed text-[#B8ADA6] max-w-sm mt-4">
              Artisanal small-batch brioche cinnamon rolls crafted with Korintje cassia, cultured
              Normandy butter, and Madagascar vanilla bean glaze.
            </p>
            <button
              type="button"
              onClick={onOpenShopModal}
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-[#D6C5B3] hover:text-[#FBF9F5] transition-colors cursor-pointer"
            >
              <span>Order Signature Gift Box</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="text-xs uppercase tracking-[0.18em] text-[#B8ADA6] mb-4">
              Atelier
            </p>
            {[
              { label: 'Collection', id: 'collection' },
              { label: 'Craft', id: 'craft' },
              { label: 'Ingredients', id: 'ingredients' },
              { label: 'Story', id: 'story' },
            ].map((item) => (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => onScrollTo(item.id)}
                  className="text-[#FBF9F5]/80 hover:text-[#FBF9F5] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </div>
            ))}
          </div>

          {/* Morning Bake Dispatch List */}
          <div className="md:col-span-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#B8ADA6] mb-4">
              Morning Release Notes
            </p>
            <p className="text-sm text-[#B8ADA6] mb-4">
              Receive seasonal single-origin bake announcements and weekend box allocations.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-xs text-[#D6C5B3] py-2">
                <Check className="w-4 h-4" />
                <span>Added to the morning bake dispatch list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address for seasonal bake releases"
                  className="flex-1 h-11 px-4 rounded-full bg-[#1E1916] border border-[#FBF9F5]/15 text-xs text-[#FBF9F5] placeholder:text-[#B8ADA6]/60 focus:outline-none focus:border-[#D6C5B3]"
                />
                <button
                  type="submit"
                  className="h-11 px-5 rounded-full bg-[#D6C5B3] text-[#14110F] hover:bg-[#E7D8C7] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B8ADA6]">
          <p>© {new Date().getFullYear()} SWIRL Patisserie Atelier. Baked fresh daily.</p>
          <p className="tabular-nums">418 Mercer St · Tue–Sun 07:30 – 18:00</p>
        </div>
      </div>
    </footer>
  );
};
