import React from 'react';
import { ShoppingBag } from 'lucide-react';

interface FloatingShopButtonProps {
  cartCount: number;
  onClick: () => void;
}

export const FloatingShopButton: React.FC<FloatingShopButtonProps> = ({
  cartCount,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Shop Now — open bag (${cartCount} items)`}
      className="fixed bottom-6 right-6 z-50 h-11 px-5 rounded-full bg-[#1A1412] border border-[#3A322E] text-[#FBF9F5] shadow-[0_14px_34px_rgba(20,17,15,0.35)] inline-flex items-center gap-2.5 text-xs font-medium tracking-wide hover:bg-[#261E1B] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C5B3]"
    >
      <ShoppingBag className="w-4 h-4 text-[#D6C5B3]" aria-hidden="true" />
      <span>Shop Now</span>
      <span
        aria-hidden="true"
        className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#EF4444] border-2 border-[#1A1412]"
      />
    </button>
  );
};
