import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { BOX_SIZES, DELIVERY_WINDOWS, SWIRL_PRODUCTS } from '../data/swirlCatalog';
import { BoxSizeOption, SwirlProduct } from '../types/swirl';

interface QuickShopModalProps {
  isOpen: boolean;
  initialProductId: string;
  onClose: () => void;
  onAddToCart: (payload: {
    product: SwirlProduct;
    boxSize: BoxSizeOption;
    deliveryWindow: string;
    giftNote: string;
    quantity: number;
  }) => void;
}

export const QuickShopModal: React.FC<QuickShopModalProps> = ({
  isOpen,
  initialProductId,
  onClose,
  onAddToCart,
}) => {
  const [selectedProductId, setSelectedProductId] = useState(initialProductId);
  const [selectedBoxId, setSelectedBoxId] = useState<BoxSizeOption['id']>('box-6');
  const [deliveryWindow, setDeliveryWindow] = useState(DELIVERY_WINDOWS[0]);
  const [giftNote, setGiftNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (isOpen) {
      setSelectedProductId(initialProductId || SWIRL_PRODUCTS[0].id);
      setQuantity(1);
    }
  }, [isOpen, initialProductId]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const activeProduct =
    SWIRL_PRODUCTS.find((p) => p.id === selectedProductId) ?? SWIRL_PRODUCTS[0];
  const activeBox = BOX_SIZES.find((b) => b.id === selectedBoxId) ?? BOX_SIZES[1];
  const unitPrice = Math.max(18, activeBox.price + activeProduct.basePriceDelta);
  const totalPrice = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart({
      product: activeProduct,
      boxSize: activeBox,
      deliveryWindow,
      giftNote: giftNote.trim(),
      quantity,
    });
    setGiftNote('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-shop-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#14110F]/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto swirl-scroll rounded-3xl bg-[#FBF9F5] text-[#1A1412] border border-[#1A1412]/12 shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Left Image Preview Column */}
            <div className="md:col-span-5 bg-[#E5D7C4] p-6 sm:p-8 flex flex-col justify-between">
              <div className="aspect-square rounded-2xl overflow-hidden bg-[#D5C3AA] shadow-md mb-6">
                <img
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#4A403A] mb-2">
                  {activeProduct.originTag}
                </p>
                <h3 className="font-serif text-2xl font-medium text-[#1A1412] mb-2">
                  {activeProduct.name}
                </h3>
                <p className="text-xs leading-relaxed text-[#4A403A]">
                  {activeProduct.tastingNotes}
                </p>
              </div>
            </div>

            {/* Right Configurator Form Column */}
            <form onSubmit={handleSubmit} className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1A1412]/10">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C534E] mb-1">
                      Atelier Box Configurator
                    </p>
                    <h2 id="quick-shop-title" className="font-serif text-3xl font-medium">
                      Compose Your Box
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close product configurator"
                    className="w-10 h-10 rounded-full border border-[#1A1412]/15 flex items-center justify-center hover:bg-[#1A1412]/5 transition-colors cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Flavor Selection */}
                <div className="mt-5">
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5C534E] mb-2.5">
                    01 · Select Flavor Edition
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SWIRL_PRODUCTS.map((product) => {
                      const selected = product.id === activeProduct.id;
                      return (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => setSelectedProductId(product.id)}
                          className={`px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            selected
                              ? 'bg-[#1A1412] text-[#FBF9F5] border-[#1A1412]'
                              : 'bg-white/60 text-[#1A1412] border-[#1A1412]/12 hover:border-[#1A1412]/35'
                          }`}
                        >
                          <span className="text-xs font-medium truncate">{product.name}</span>
                          {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Box Size Selection */}
                <div className="mt-5">
                  <label className="block text-xs uppercase tracking-[0.16em] text-[#5C534E] mb-2.5">
                    02 · Box Size
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {BOX_SIZES.map((box) => {
                      const selected = box.id === activeBox.id;
                      const boxPrice = Math.max(18, box.price + activeProduct.basePriceDelta);
                      return (
                        <button
                          key={box.id}
                          type="button"
                          onClick={() => setSelectedBoxId(box.id)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            selected
                              ? 'bg-[#1A1412] text-[#FBF9F5] border-[#1A1412]'
                              : 'bg-white/60 text-[#1A1412] border-[#1A1412]/12 hover:border-[#1A1412]/35'
                          }`}
                        >
                          <div className="text-xs font-semibold">{box.label}</div>
                          <div
                            className={`text-sm font-medium tabular-nums mt-1 ${
                              selected ? 'text-[#D6C5B3]' : 'text-[#5C534E]'
                            }`}
                          >
                            ${boxPrice}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-[#5C534E] mt-2">{activeBox.servingNote}</p>
                </div>

                {/* Warm Delivery Window */}
                <div className="mt-5">
                  <label
                    htmlFor="delivery-window-select"
                    className="block text-xs uppercase tracking-[0.16em] text-[#5C534E] mb-2"
                  >
                    03 · Preferred Hearth Dispatch
                  </label>
                  <select
                    id="delivery-window-select"
                    value={deliveryWindow}
                    onChange={(e) => setDeliveryWindow(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white/75 text-xs font-medium text-[#1A1412] focus:outline-none focus:border-[#1A1412]"
                  >
                    {DELIVERY_WINDOWS.map((win) => (
                      <option key={win} value={win}>
                        {win}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Gift Note */}
                <div className="mt-4">
                  <label
                    htmlFor="gift-note-input"
                    className="block text-xs uppercase tracking-[0.16em] text-[#5C534E] mb-2"
                  >
                    Handwritten Parchment Card (Optional)
                  </label>
                  <input
                    id="gift-note-input"
                    type="text"
                    maxLength={90}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Add a brief message for the keepsake ribbon card..."
                    className="w-full h-10 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white/75 text-xs text-[#1A1412] placeholder:text-[#5C534E]/60 focus:outline-none focus:border-[#1A1412]"
                  />
                </div>
              </div>

              {/* Quantity & Add to Bag Footer */}
              <div className="pt-5 border-t border-[#1A1412]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center border border-[#1A1412]/20 rounded-full h-11 px-1.5 bg-white/70">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease box quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#1A1412]/8 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                    aria-label="Increase box quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#1A1412]/8 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-8 py-3.5 rounded-full bg-[#1A1412] text-[#FBF9F5] hover:bg-[#2E2521] text-xs font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                >
                  Add to Bag · ${totalPrice}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
