import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

interface SignInModalProps {
  isOpen: boolean;
  memberName: string | null;
  onClose: () => void;
  onSignIn: (name: string) => void;
  onSignOut: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({
  isOpen,
  memberName,
  onClose,
  onSignIn,
  onSignOut,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const display = name.trim() || email.split('@')[0] || 'Atelier Member';
    onSignIn(display);
    setName('');
    setEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signin-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#14110F]/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl bg-[#FBF9F5] text-[#1A1412] border border-[#1A1412]/12 p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1A1412]/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C534E] mb-1">
                  SWIRL Atelier
                </p>
                <h2 id="signin-modal-title" className="font-serif text-2xl font-medium">
                  {memberName ? `Welcome, ${memberName}` : 'Member Sign In'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sign in dialog"
                className="w-9 h-9 rounded-full border border-[#1A1412]/15 flex items-center justify-center hover:bg-[#1A1412]/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {memberName ? (
              <div className="pt-6 space-y-5">
                <p className="text-sm text-[#5C534E] leading-relaxed">
                  You are signed in to your SWIRL Atelier profile with priority access to weekend
                  single-origin morning bakes.
                </p>
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onSignOut();
                      onClose();
                    }}
                    className="px-5 py-2.5 rounded-full border border-[#1A1412]/20 text-xs font-medium hover:bg-[#1A1412]/5 cursor-pointer"
                  >
                    Sign Out
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-6 py-2.5 rounded-full bg-[#1A1412] text-[#FBF9F5] text-xs font-medium cursor-pointer"
                  >
                    Continue
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-5 space-y-4">
                <div>
                  <label
                    htmlFor="member-name"
                    className="block text-xs uppercase tracking-[0.14em] text-[#5C534E] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="member-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Julian Mercer"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white text-sm focus:outline-none focus:border-[#1A1412]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="member-email"
                    className="block text-xs uppercase tracking-[0.14em] text-[#5C534E] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="member-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="julian@example.com"
                    className="w-full h-11 px-3.5 rounded-xl border border-[#1A1412]/15 bg-white text-sm focus:outline-none focus:border-[#1A1412]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#1A1412] text-[#FBF9F5] hover:bg-[#2E2521] text-xs font-medium tracking-wide transition-colors cursor-pointer"
                >
                  Enter Atelier
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
