import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem, OrderConfirmation } from '../types/swirl';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onOpenConfigurator: () => void;
}

const FREE_SHIPPING_THRESHOLD = 65;

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenConfigurator,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, step]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalBoxes = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 9;
  const orderTotal = subtotal + shippingFee;
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `SW-${Math.floor(1040 + Math.random() * 8900)}`;
    const primaryWindow = items[0]?.deliveryWindow ?? 'Morning Bake · 08:00 – 10:30 AM';

    setConfirmation({
      orderNumber: orderNum,
      customerName: customerName.trim(),
      email: email.trim(),
      address: `${address.trim()}, ${postalCode.trim()}`,
      total: orderTotal,
      itemCount: totalBoxes,
      deliveryWindow: primaryWindow,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    onClearCart();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag drawer"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#14110F]/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-[#FBF9F5] text-[#1A1412] border-l border-[#1A1412]/12 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#1A1412]/10 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('bag')}
                    aria-label="Return to bag"
                    className="w-8 h-8 rounded-full border border-[#1A1412]/15 flex items-center justify-center hover:bg-[#1A1412]/5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#5C534E]">
                    {step === 'confirmed'
                      ? 'Order Receipt'
                      : step === 'checkout'
                        ? 'Courier Dispatch'
                        : 'Your Selection'}
                  </p>
                  <h2 className="font-serif text-2xl font-medium">
                    {step === 'confirmed'
                      ? 'Confirmed'
                      : step === 'checkout'
                        ? 'Delivery Details'
                        : `Atelier Bag (${totalBoxes})`}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close shopping bag"
                className="w-10 h-10 rounded-full border border-[#1A1412]/15 flex items-center justify-center hover:bg-[#1A1412]/5 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Complimentary Chilled Courier Progress Bar */}
            {step === 'bag' && items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#EFE9DF] border-b border-[#1A1412]/8">
                <p className="text-xs text-[#4A403A] mb-2">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary insulated courier delivery unlocked.'
                    : `Add $${remainingForFreeShipping} more for complimentary insulated courier delivery.`}
                </p>
                <div className="w-full h-1 rounded-full bg-[#1A1412]/12 overflow-hidden">
                  <div
                    className="h-full bg-[#1A1412] transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            )}

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto swirl-scroll px-6 py-6">
              {step === 'confirmed' && confirmation ? (
                <div className="py-6 space-y-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#1A1412] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#5C534E]">
                        Order #{confirmation.orderNumber} Confirmed
                      </p>
                      <h3 className="font-serif text-3xl font-medium mt-1">
                        Preparing your morning batch.
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#EFE9DF] space-y-3 text-xs text-[#4A403A]">
                    <div className="flex justify-between gap-4">
                      <span>Recipient</span>
                      <span className="font-medium text-[#1A1412]">
                        {confirmation.customerName}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Confirmation sent to</span>
                      <span className="font-medium text-[#1A1412] truncate">
                        {confirmation.email}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Destination</span>
                      <span className="font-medium text-[#1A1412] text-right">
                        {confirmation.address}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span>Dispatch Window</span>
                      <span className="font-medium text-[#1A1412]">
                        {confirmation.deliveryWindow}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-[#1A1412]/12 flex justify-between gap-4 text-sm font-semibold text-[#1A1412]">
                      <span>Total Paid ({confirmation.itemCount} boxes)</span>
                      <span className="tabular-nums">${confirmation.total}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('bag');
                      onClose();
                    }}
                    className="w-full py-3.5 rounded-full bg-[#1A1412] text-[#FBF9F5] text-xs font-medium tracking-wide cursor-pointer"
                  >
                    Return to Storefront
                  </button>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full min-h-[320px] flex flex-col items-center justify-center text-center px-4">
                  <div className="w-14 h-14 rounded-full bg-[#EFE9DF] flex items-center justify-center mb-4">
                    <ShoppingBag className="w-6 h-6 text-[#5C534E]" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium mb-2">
                    Your keepsake bag is empty
                  </h3>
                  <p className="text-sm text-[#5C534E] max-w-xs mb-6">
                    Select a Box of 4, 6, or 12 warm artisanal cinnamon rolls glazed to order.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenConfigurator();
                    }}
                    className="px-7 py-3.5 rounded-full bg-[#1A1412] text-[#FBF9F5] text-xs font-medium tracking-wide hover:bg-[#2E2521] transition-colors cursor-pointer"
                  >
                    Configure a Box
                  </button>
                </div>
              ) : step === 'bag' ? (
                <div className="divide-y divide-[#1A1412]/10">
                  {items.map((item) => (
                    <div key={item.cartKey} className="py-5 first:pt-0 flex gap-4">
                      <img
                        src={item.image}
                        alt={item.productName}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#EFE9DF]"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-serif text-lg font-medium leading-snug">
                            {item.productName}
                          </h4>
                          <span className="text-sm font-medium tabular-nums shrink-0">
                            ${item.unitPrice * item.quantity}
                          </span>
                        </div>
                        <p className="text-xs text-[#5C534E] mt-0.5">
                          {item.boxSize.label} · {item.deliveryWindow.split('·')[0].trim()}
                        </p>
                        {item.giftNote && (
                          <p className="text-[11px] italic text-[#5C534E] mt-1 truncate">
                            Note: &ldquo;{item.giftNote}&rdquo;
                          </p>
                        )}

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#1A1412]/15 rounded-full h-8 px-1">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, -1)}
                              aria-label={`Decrease quantity for ${item.productName}`}
                              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#1A1412]/8 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartKey, 1)}
                              aria-label={`Increase quantity for ${item.productName}`}
                              className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-[#1A1412]/8 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartKey)}
                            aria-label={`Remove ${item.productName}`}
                            className="p-1.5 text-[#5C534E] hover:text-[#1A1412] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs uppercase tracking-[0.14em] text-[#5C534E] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Clara Beaumont"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white text-sm focus:outline-none focus:border-[#1A1412]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-xs uppercase tracking-[0.14em] text-[#5C534E] mb-1.5"
                    >
                      Email for Dispatch Updates
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@atelier.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white text-sm focus:outline-none focus:border-[#1A1412]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs uppercase tracking-[0.14em] text-[#5C534E] mb-1.5"
                    >
                      Street Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="418 Mercer Street, Apt 4B"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white text-sm focus:outline-none focus:border-[#1A1412]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-xs uppercase tracking-[0.14em] text-[#5C534E] mb-1.5"
                    >
                      Postal Code
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="10013"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white text-sm focus:outline-none focus:border-[#1A1412]"
                    />
                  </div>
                </form>
              )}
            </div>

            {/* Footer Totals & Checkout Action */}
            {items.length > 0 && step !== 'confirmed' && (
              <div className="px-6 py-5 border-t border-[#1A1412]/10 bg-[#F4EFE6] space-y-4">
                <div className="space-y-1.5 text-xs text-[#5C534E]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#1A1412]">${subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Insulated Courier</span>
                    <span className="tabular-nums font-medium text-[#1A1412]">
                      {shippingFee === 0 ? 'Complimentary' : `$${shippingFee}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#1A1412]/10 flex justify-between text-sm font-semibold text-[#1A1412]">
                    <span>Total</span>
                    <span className="tabular-nums">${orderTotal}</span>
                  </div>
                </div>

                {step === 'bag' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 rounded-full bg-[#1A1412] text-[#FBF9F5] hover:bg-[#2E2521] text-xs font-medium tracking-wide transition-colors cursor-pointer"
                  >
                    Proceed to Dispatch · ${orderTotal}
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full py-3.5 rounded-full bg-[#1A1412] text-[#FBF9F5] hover:bg-[#2E2521] text-xs font-medium tracking-wide transition-colors cursor-pointer"
                  >
                    Confirm Bakery Order · ${orderTotal}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
