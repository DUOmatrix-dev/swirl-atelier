import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { BOX_SIZES, DELIVERY_WINDOWS, SWIRL_PRODUCTS } from './data/swirlCatalog';
import { BoxSizeOption, CartItem, ShowcaseTheme, SwirlProduct } from './types/swirl';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { CollectionSection } from './components/CollectionSection';
import { CraftAndIngredients } from './components/CraftAndIngredients';
import { QuickShopModal } from './components/QuickShopModal';
import { CartDrawer } from './components/CartDrawer';
import { FloatingShopButton } from './components/FloatingShopButton';
import { SignInModal } from './components/SignInModal';
import { Footer } from './components/Footer';

const CART_STORAGE_KEY = 'swirl_atelier_cart_v1';
const MEMBER_STORAGE_KEY = 'swirl_atelier_member_v1';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  const [activeTheme, setActiveTheme] = useState<ShowcaseTheme>('ivory');
  const [searchQuery, setSearchQuery] = useState('');
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [modalProductId, setModalProductId] = useState<string>(SWIRL_PRODUCTS[0].id);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const [memberName, setMemberName] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(MEMBER_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback cleanly to empty cart
    }
    return [];
  });

  // Persist cart items
  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  // Persist member name
  useEffect(() => {
    try {
      if (memberName) {
        window.localStorage.setItem(MEMBER_STORAGE_KEY, memberName);
      } else {
        window.localStorage.removeItem(MEMBER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [memberName]);

  // Initialize Lenis smooth scrolling
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleScrollTo = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenShopModal = useCallback((productId?: string) => {
    setModalProductId(productId || SWIRL_PRODUCTS[0].id);
    setIsShopModalOpen(true);
  }, []);

  const handleAddToCart = useCallback(
    ({
      product,
      boxSize,
      deliveryWindow,
      giftNote,
      quantity,
    }: {
      product: SwirlProduct;
      boxSize: BoxSizeOption;
      deliveryWindow: string;
      giftNote: string;
      quantity: number;
    }) => {
      const unitPrice = Math.max(18, boxSize.price + product.basePriceDelta);
      const cartKey = `${product.id}__${boxSize.id}__${deliveryWindow}__${giftNote}`;

      setCartItems((prev) => {
        const existingIndex = prev.findIndex((item) => item.cartKey === cartKey);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            cartKey,
            productId: product.id,
            productName: product.name,
            image: product.image,
            boxSize,
            deliveryWindow,
            giftNote: giftNote || undefined,
            unitPrice,
            quantity,
          },
        ];
      });

      setIsCartOpen(true);
    },
    []
  );

  const handleQuickAddProduct = useCallback(
    (product: SwirlProduct) => {
      handleAddToCart({
        product,
        boxSize: BOX_SIZES[0],
        deliveryWindow: DELIVERY_WINDOWS[0],
        giftNote: '',
        quantity: 1,
      });
    },
    [handleAddToCart]
  );

  const handleUpdateQuantity = useCallback((cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1A1412] selection:bg-[#1A1412] selection:text-[#FBF9F5]">
      <Navbar
        activeTheme={activeTheme}
        cartCount={totalCartCount}
        memberName={memberName}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSignIn={() => setIsSignInOpen(true)}
        onSelectProduct={(product) => handleOpenShopModal(product.id)}
        onScrollTo={handleScrollTo}
      />

      <main>
        <HeroShowcase
          onThemeChange={setActiveTheme}
          onOpenShopModal={handleOpenShopModal}
        />

        <CollectionSection
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onConfigureProduct={(product) => handleOpenShopModal(product.id)}
          onQuickAddProduct={handleQuickAddProduct}
        />

        <CraftAndIngredients onOpenShopModal={handleOpenShopModal} />
      </main>

      <Footer
        onScrollTo={handleScrollTo}
        onOpenShopModal={() => handleOpenShopModal()}
      />

      <FloatingShopButton
        cartCount={totalCartCount}
        onClick={() => setIsCartOpen(true)}
      />

      <QuickShopModal
        isOpen={isShopModalOpen}
        initialProductId={modalProductId}
        onClose={() => setIsShopModalOpen(false)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onOpenConfigurator={() => handleOpenShopModal()}
      />

      <SignInModal
        isOpen={isSignInOpen}
        memberName={memberName}
        onClose={() => setIsSignInOpen(false)}
        onSignIn={(name) => setMemberName(name)}
        onSignOut={() => setMemberName(null)}
      />
    </div>
  );
}
