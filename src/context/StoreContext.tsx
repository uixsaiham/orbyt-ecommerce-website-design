import { asset } from '../assets';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { CATALOG } from '../data/catalog';

export type RoutePath = string;

export interface RegionOption {
  code: string;
  flag: string;
  country: string;
  city: string;
  delivery: string;
  currencyCode: string;
  currencyBadge: string;
  symbol: string;
  rateFromEur: number;
}

export const REGIONS: RegionOption[] = [
  {
    code: 'SE',
    flag: '🇸🇪',
    country: 'Sweden',
    city: 'Stockholm',
    delivery: 'Express 2 to 4 days · Duties included',
    currencyCode: 'EUR',
    currencyBadge: 'EUR €',
    symbol: '€',
    rateFromEur: 1,
  },
  {
    code: 'GB',
    flag: '🇬🇧',
    country: 'United Kingdom',
    city: 'London',
    delivery: 'Express 2 to 3 days · Duties included',
    currencyCode: 'GBP',
    currencyBadge: 'GBP £',
    symbol: '£',
    rateFromEur: 0.88,
  },
  {
    code: 'US',
    flag: '🇺🇸',
    country: 'United States',
    city: 'New York',
    delivery: 'Express 3 to 5 days · Taxes at checkout',
    currencyCode: 'USD',
    currencyBadge: 'USD $',
    symbol: '$',
    rateFromEur: 1.06,
  },
  {
    code: 'DE',
    flag: '🇩🇪',
    country: 'Germany',
    city: 'Berlin',
    delivery: 'Express 1 to 3 days · Duties included',
    currencyCode: 'EUR',
    currencyBadge: 'EUR €',
    symbol: '€',
    rateFromEur: 1,
  },
  {
    code: 'JP',
    flag: '🇯🇵',
    country: 'Japan',
    city: 'Tokyo',
    delivery: 'Express 4 to 6 days · Duties included',
    currencyCode: 'JPY',
    currencyBadge: 'JPY ¥',
    symbol: '¥',
    rateFromEur: 162,
  },
  {
    code: 'AE',
    flag: '🇦🇪',
    country: 'United Arab Emirates',
    city: 'Dubai',
    delivery: 'Express 3 to 5 days · Duties included',
    currencyCode: 'AED',
    currencyBadge: 'AED',
    symbol: 'AED ',
    rateFromEur: 3.9,
  },
];

export interface CartItem {
  id: string;
  productSlug?: string;
  name: string;
  variantBag: string;
  variantCompact: string;
  unitPriceEur: number;
  qty: number;
  image: string;
}

export interface CheckoutInfo {
  email: string;
  marketingOptIn: boolean;
  firstName: string;
  lastName: string;
  street: string;
  postalCode: string;
  city: string;
  phone: string;
  deliveryMethod: 'express' | 'priority' | 'pickup';
  paymentMethod: 'card' | 'klarna' | 'swish' | 'paypal' | 'express_wallet';
  expressWalletName?: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  nameOnCard: string;
  billingSame: boolean;
  billingStreet: string;
  isGift: boolean;
  giftMessage: string;
}

export interface PlacedOrder {
  orderNumber: string;
  trackingCode: string;
  dateLabel: string;
  items: CartItem[];
  subtotalEur: number;
  shippingEur: number;
  discountEur: number;
  tradeInEur: number;
  totalEur: number;
  currencyCode: string;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    street: string;
    postalCode: string;
    city: string;
    country: string;
    phone: string;
  };
  deliveryMethodLabel: string;
  paymentSummary: string;
  deliveryInstruction: string;
  smsUpdatesPhone?: string;
  isGift?: boolean;
  giftMessage?: string;
}

const INITIAL_CART: CartItem[] = [
  {
    id: 'halo-one-graphite-bundle',
    productSlug: 'halo-one',
    name: 'Halo One Wireless',
    variantBag: 'Graphite · Standard · Travel Bundle',
    variantCompact: 'Graphite · Travel Bundle',
    unitPriceEur: 359,
    qty: 1,
    image: asset('a9724.png'),
  },
  {
    id: 'pulse-buds-pro-signal',
    productSlug: 'pulse-buds-pro',
    name: 'Pulse Buds Pro',
    variantBag: 'Signal · ORBYT Care 2 years',
    variantCompact: 'Signal · Care 2 years',
    unitPriceEur: 208,
    qty: 1,
    image: asset('fc2dd.png'),
  },
];

const INITIAL_ORDER: PlacedOrder = {
  orderNumber: 'ORB-48213-SE',
  trackingCode: 'DHL 3SABC 0042 1188',
  dateLabel: '2 Dec 2026',
  items: INITIAL_CART,
  subtotalEur: 567,
  shippingEur: 0,
  discountEur: 56.7,
  tradeInEur: 0,
  totalEur: 510.3,
  currencyCode: 'EUR',
  customer: {
    firstName: 'Maya',
    lastName: 'Lindqvist',
    email: 'maya.lindqvist@mail.se',
    street: 'Götgatan 48',
    postalCode: '118 26',
    city: 'Stockholm',
    country: 'Sweden',
    phone: '+46 70 123 45 67',
  },
  deliveryMethodLabel: 'Express · DHL',
  paymentSummary: 'Visa ending 4242 · charged in EUR',
  deliveryInstruction: 'Leave with a neighbour or in a safe place',
};

interface StoreContextValue {
  route: string;
  categorySlug: string;
  productSlug: string;
  initialFinish: string | null;
  searchFilterQuery: string;
  setSearchFilterQuery: (q: string) => void;
  navigate: (to: string, opts?: { finish?: string; searchQuery?: string }) => void;

  region: RegionOption;
  setRegion: (r: RegionOption) => void;
  language: string;
  setLanguage: (l: string) => void;

  isRegionOpen: boolean;
  setRegionOpen: (open: boolean) => void;
  isMiniBagOpen: boolean;
  setMiniBagOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setAccountOpen: (open: boolean) => void;
  isFilmOpen: boolean;
  setFilmOpen: (open: boolean) => void;
  isTradeInOpen: boolean;
  setTradeInOpen: (open: boolean) => void;
  arProductSlug: string | null;
  setArProductSlug: (slug: string | null) => void;
  isSupportChatOpen: boolean;
  setSupportChatOpen: (open: boolean) => void;
  infoSheetTopic: string | null;
  setInfoSheetTopic: (topic: string | null) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;

  lastAddedBanner: string;
  cart: CartItem[];
  savedItems: CartItem[];
  cartCount: number;
  subtotalEur: number;
  discountEur: number;
  tradeInCreditEur: number;
  setTradeInCreditEur: (eur: number) => void;
  shippingEur: number;
  setShippingEur: (v: number) => void;
  totalEur: number;
  promoCode: string;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  saveCartItemForLater: (id: string) => void;
  moveSavedToCart: (id: string) => void;
  removeSavedItem: (id: string) => void;
  addToCart: (item: Omit<CartItem, 'qty'>, qty?: number, openDrawer?: boolean) => void;

  wishlist: Record<string, boolean>;
  wishlistCount: number;
  toggleWishlist: (slugOrId: string) => void;

  compareSlugs: string[];
  addToCompare: (slug: string, navigateThere?: boolean) => void;
  removeFromCompare: (slug: string) => void;
  resetCompare: () => void;

  checkoutInfo: CheckoutInfo;
  updateCheckoutInfo: (patch: Partial<CheckoutInfo>) => void;
  orders: PlacedOrder[];
  activeOrder: PlacedOrder;
  setActiveOrder: (order: PlacedOrder) => void;
  updateActiveOrder: (patch: Partial<PlacedOrder>) => void;
  placeOrder: (overridePaymentLabel?: string) => void;

  formatEur: (amountEur: number, decimals?: boolean) => string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function normalizeRoute(pathname: string): string {
  if (pathname === '/' || pathname === '') return '/';
  if (pathname.startsWith('/category/')) return pathname;
  if (pathname.startsWith('/product/')) return pathname;
  const exact = [
    '/compare',
    '/bag',
    '/checkout/shipping',
    '/checkout/payment',
    '/order-confirmed',
    '/track-order',
  ];
  if (exact.includes(pathname)) return pathname;
  return '/';
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.hash.slice(1) || '/'));
  const [initialFinish, setInitialFinish] = useState<string | null>(null);
  const [searchFilterQuery, setSearchFilterQuery] = useState<string>('');

  const [region, setRegion] = useState<RegionOption>(REGIONS[0]);
  const [language, setLanguage] = useState<string>('English');

  const [isRegionOpen, setRegionOpen] = useState(false);
  const [isMiniBagOpen, setMiniBagOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isAccountOpen, setAccountOpen] = useState(false);
  const [isFilmOpen, setFilmOpen] = useState(false);
  const [isTradeInOpen, setTradeInOpen] = useState(false);
  const [arProductSlug, setArProductSlug] = useState<string | null>(null);
  const [isSupportChatOpen, setSupportChatOpen] = useState(false);
  const [infoSheetTopic, setInfoSheetTopic] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [lastAddedBanner, setLastAddedBanner] = useState(
    'Halo One Wireless added · free express shipping unlocked'
  );
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [savedItems, setSavedItems] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState('WELCOME10');
  const [tradeInCreditEur, setTradeInCreditEur] = useState(0);
  const [shippingEur, setShippingEur] = useState(0);
  const [wishlist, setWishlist] = useState<Record<string, boolean>>({});
  const [compareSlugs, setCompareSlugs] = useState<string[]>([
    'halo-one',
    'halo-one-porcelain',
    'pulse-buds-pro',
  ]);

  const [checkoutInfo, setCheckoutInfo] = useState<CheckoutInfo>({
    email: 'maya.lindqvist@mail.se',
    marketingOptIn: true,
    firstName: 'Maya',
    lastName: 'Lindqvist',
    street: 'Götgatan 48',
    postalCode: '118 26',
    city: 'Stockholm',
    phone: '+46  70 123 45 67',
    deliveryMethod: 'express',
    paymentMethod: 'card',
    cardNumber: '4242  4242  4242  4242',
    expiry: '08 / 29',
    cvc: '•••',
    nameOnCard: 'Maya Lindqvist',
    billingSame: true,
    billingStreet: '',
    isGift: false,
    giftMessage: '',
  });

  const [orders, setOrders] = useState<PlacedOrder[]>([INITIAL_ORDER]);
  const [activeOrder, setActiveOrder] = useState<PlacedOrder>(INITIAL_ORDER);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    const onPop = () => {
      setRoute(normalizeRoute(window.location.hash.slice(1) || '/'));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('hashchange', onPop);
    };
  }, []);

  const closeAllOverlays = () => {
    setRegionOpen(false);
    setMiniBagOpen(false);
    setSearchOpen(false);
    setWishlistOpen(false);
    setAccountOpen(false);
    setFilmOpen(false);
    setTradeInOpen(false);
    setArProductSlug(null);
    setInfoSheetTopic(null);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        closeAllOverlays();
        setSupportChatOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = (to: string, opts?: { finish?: string; searchQuery?: string }) => {
    closeAllOverlays();
    const target = normalizeRoute(to);
    if (opts?.finish) {
      setInitialFinish(opts.finish);
    } else if (!target.startsWith('/product/')) {
      setInitialFinish(null);
    }
    if (opts?.searchQuery !== undefined) {
      setSearchFilterQuery(opts.searchQuery);
    } else if (!target.startsWith('/category/')) {
      setSearchFilterQuery('');
    }
    if (window.location.hash.slice(1) !== target) {
      window.history.pushState({}, '', `#${target}`);
    }
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast('Removed item from bag');
  };

  const saveCartItemForLater = (id: string) => {
    const found = cart.find((c) => c.id === id);
    if (!found) return;
    setCart((prev) => prev.filter((c) => c.id !== id));
    setSavedItems((prev) => (prev.some((s) => s.id === id) ? prev : [found, ...prev]));
    if (found.productSlug) {
      setWishlist((prev) => ({ ...prev, [found.productSlug!]: true }));
    }
    showToast(`${found.name} saved for later`);
  };

  const moveSavedToCart = (id: string) => {
    const found = savedItems.find((s) => s.id === id);
    if (!found) return;
    setSavedItems((prev) => prev.filter((s) => s.id !== id));
    addToCart(
      {
        id: found.id,
        productSlug: found.productSlug,
        name: found.name,
        variantBag: found.variantBag,
        variantCompact: found.variantCompact,
        unitPriceEur: found.unitPriceEur,
        image: found.image,
      },
      found.qty,
      false
    );
    showToast(`${found.name} moved back to bag`);
  };

  const removeSavedItem = (id: string) => {
    setSavedItems((prev) => prev.filter((s) => s.id !== id));
  };

  const addToCart = (newItem: Omit<CartItem, 'qty'>, qty = 1, openDrawer = true) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === newItem.id);
      if (existing) {
        return prev.map((i) => (i.id === newItem.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { ...newItem, qty }];
    });
    setLastAddedBanner(`${newItem.name} added · free express shipping unlocked`);
    if (openDrawer) {
      setMiniBagOpen(true);
    } else {
      showToast(`${newItem.name} added to bag`);
    }
  };

  const toggleWishlist = (slugOrId: string) => {
    const prod = CATALOG.find((p) => p.slug === slugOrId);
    const key = prod ? prod.slug : slugOrId;
    setWishlist((prev) => {
      const next = !prev[key];
      showToast(
        next
          ? `Saved ${prod ? prod.name : 'item'} to wishlist`
          : `Removed ${prod ? prod.name : 'item'} from wishlist`
      );
      return { ...prev, [key]: next };
    });
  };

  const addToCompare = (slug: string, navigateThere = true) => {
    const existsInCatalog = CATALOG.some((p) => p.slug === slug);
    const targetSlug = existsInCatalog ? slug : 'halo-one';
    setCompareSlugs((prev) => {
      if (prev.includes(targetSlug)) return prev;
      if (prev.length >= 4) {
        return [...prev.slice(1), targetSlug];
      }
      return [...prev, targetSlug];
    });
    if (navigateThere) {
      navigate('/compare');
    } else {
      const prod = CATALOG.find((p) => p.slug === targetSlug);
      showToast(`${prod?.name || 'Product'} added to comparison`);
    }
  };

  const removeFromCompare = (slug: string) => {
    setCompareSlugs((prev) => (prev.length <= 1 ? prev : prev.filter((s) => s !== slug)));
  };

  const resetCompare = () => {
    setCompareSlugs(['halo-one', 'halo-one-porcelain', 'pulse-buds-pro']);
  };

  const applyPromoCode = (raw: string): { ok: boolean; message: string } => {
    const code = raw.trim().toUpperCase();
    if (!code) return { ok: false, message: 'Enter a promo or gift code' };
    if (code === 'WELCOME10') {
      setPromoCode('WELCOME10');
      showToast('Promo WELCOME10 applied (10% off)');
      return { ok: true, message: 'WELCOME10 applied · 10% off' };
    }
    if (code === 'ORBYT20') {
      setPromoCode('ORBYT20');
      showToast('Promo ORBYT20 applied (20% off)');
      return { ok: true, message: 'ORBYT20 applied · 20% off' };
    }
    if (code === 'STUDIO50') {
      setPromoCode('STUDIO50');
      showToast('Gift voucher STUDIO50 applied (€50 off)');
      return { ok: true, message: 'STUDIO50 applied · €50 off' };
    }
    return { ok: false, message: 'Invalid code · try WELCOME10, ORBYT20, or STUDIO50' };
  };

  const clearPromoCode = () => {
    setPromoCode('');
    showToast('Promo code removed');
  };

  const updateCheckoutInfo = (patch: Partial<CheckoutInfo>) => {
    setCheckoutInfo((prev) => ({ ...prev, ...patch }));
  };

  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0);
  const subtotalEur = cart.reduce((acc, i) => acc + i.unitPriceEur * i.qty, 0);
  const discountEur =
    promoCode === 'WELCOME10'
      ? subtotalEur * 0.1
      : promoCode === 'ORBYT20'
      ? subtotalEur * 0.2
      : promoCode === 'STUDIO50'
      ? Math.min(subtotalEur, 50)
      : 0;
  const totalEur = Math.max(0, subtotalEur - discountEur - tradeInCreditEur + shippingEur);

  const formatEur = (amountEur: number, decimals = true) => {
    const converted = amountEur * region.rateFromEur;
    if (region.currencyCode === 'EUR') {
      if (!decimals) return `€ ${Math.round(converted)}`;
      return `€ ${converted.toFixed(2).replace('.', ',')}`;
    }
    if (region.currencyCode === 'JPY') {
      return `¥ ${Math.round(converted).toLocaleString('en-US')}`;
    }
    if (region.currencyCode === 'AED') {
      return `AED ${Math.round(converted).toLocaleString('en-US')}`;
    }
    if (region.currencyCode === 'GBP') {
      if (!decimals) return `£ ${Math.round(converted).toLocaleString('en-US')}`;
      return `£ ${converted.toFixed(2)}`;
    }
    // USD
    if (!decimals) return `$${Math.round(converted).toLocaleString('en-US')}`;
    return `$${converted.toFixed(2)}`;
  };

  const placeOrder = (overridePaymentLabel?: string) => {
    const itemsSnapshot = cart.length > 0 ? [...cart] : [...INITIAL_CART];
    const sub = itemsSnapshot.reduce((acc, i) => acc + i.unitPriceEur * i.qty, 0);
    const disc =
      promoCode === 'WELCOME10'
        ? sub * 0.1
        : promoCode === 'ORBYT20'
        ? sub * 0.2
        : promoCode === 'STUDIO50'
        ? Math.min(sub, 50)
        : 0;
    const tot = Math.max(0, sub - disc - tradeInCreditEur + shippingEur);

    const deliveryMethodLabel =
      checkoutInfo.deliveryMethod === 'priority'
        ? 'Priority · UPS'
        : checkoutInfo.deliveryMethod === 'pickup'
        ? `Pickup point · PostNord (${region.city})`
        : 'Express · DHL';

    const digits = checkoutInfo.cardNumber.replace(/\D/g, '');
    const last4 = digits.slice(-4) || '4242';
    const paymentSummary =
      overridePaymentLabel ||
      (checkoutInfo.paymentMethod === 'klarna'
        ? `Klarna · 4 interest-free payments in ${region.currencyCode}`
        : checkoutInfo.paymentMethod === 'swish'
        ? `Swish instant bank payment · ${checkoutInfo.phone}`
        : checkoutInfo.paymentMethod === 'paypal'
        ? `PayPal (${checkoutInfo.email}) · charged in ${region.currencyCode}`
        : `Visa ending ${last4} · charged in ${region.currencyCode}`);

    const randomId = Math.floor(48214 + Math.random() * 40000);
    const newOrder: PlacedOrder = {
      orderNumber: orders.length === 1 && checkoutInfo.firstName === 'Maya'
        ? 'ORB-48213-SE'
        : `ORB-${randomId}-${region.code}`,
      trackingCode: `DHL 3SABC ${String(randomId).slice(0, 4)} 1188`,
      dateLabel: 'Today',
      items: itemsSnapshot,
      subtotalEur: sub,
      shippingEur,
      discountEur: disc,
      tradeInEur: tradeInCreditEur,
      totalEur: tot,
      currencyCode: region.currencyCode,
      customer: {
        firstName: checkoutInfo.firstName || 'Maya',
        lastName: checkoutInfo.lastName || 'Lindqvist',
        email: checkoutInfo.email || 'maya.lindqvist@mail.se',
        street: checkoutInfo.street || 'Götgatan 48',
        postalCode: checkoutInfo.postalCode || '118 26',
        city: checkoutInfo.city || region.city,
        country: region.country,
        phone: checkoutInfo.phone || '+46 70 123 45 67',
      },
      deliveryMethodLabel,
      paymentSummary,
      deliveryInstruction: 'Leave with a neighbour or in a safe place',
      isGift: checkoutInfo.isGift,
      giftMessage: checkoutInfo.giftMessage,
    };

    setActiveOrder(newOrder);
    setOrders((prev) => [newOrder, ...prev.filter((o) => o.orderNumber !== newOrder.orderNumber)]);
    navigate('/order-confirmed');
    showToast(`Order ${newOrder.orderNumber} confirmed!`);
  };

  const updateActiveOrder = (patch: Partial<PlacedOrder>) => {
    setActiveOrder((prev) => {
      const updated = { ...prev, ...patch };
      setOrders((list) =>
        list.map((o) => (o.orderNumber === updated.orderNumber ? updated : o))
      );
      return updated;
    });
  };

  const categorySlug = route.startsWith('/category/')
    ? route.replace('/category/', '') || 'audio'
    : 'audio';

  const productSlug = route.startsWith('/product/')
    ? route.replace('/product/', '') || 'halo-one'
    : 'halo-one';

  const wishlistCount = Object.values(wishlist).filter(Boolean).length;

  return (
    <StoreContext.Provider
      value={{
        route,
        categorySlug,
        productSlug,
        initialFinish,
        searchFilterQuery,
        setSearchFilterQuery,
        navigate,
        region,
        setRegion: (r) => {
          setRegion(r);
          showToast(`Shopping in ${r.country} · ${r.currencyCode}`);
        },
        language,
        setLanguage,
        isRegionOpen,
        setRegionOpen,
        isMiniBagOpen,
        setMiniBagOpen,
        isSearchOpen,
        setSearchOpen,
        isWishlistOpen,
        setWishlistOpen,
        isAccountOpen,
        setAccountOpen,
        isFilmOpen,
        setFilmOpen,
        isTradeInOpen,
        setTradeInOpen,
        arProductSlug,
        setArProductSlug,
        isSupportChatOpen,
        setSupportChatOpen,
        infoSheetTopic,
        setInfoSheetTopic,
        toastMessage,
        showToast,
        lastAddedBanner,
        cart,
        savedItems,
        cartCount,
        subtotalEur,
        discountEur,
        tradeInCreditEur,
        setTradeInCreditEur,
        shippingEur,
        setShippingEur,
        totalEur,
        promoCode,
        applyPromoCode,
        clearPromoCode,
        updateQty,
        removeItem,
        saveCartItemForLater,
        moveSavedToCart,
        removeSavedItem,
        addToCart,
        wishlist,
        wishlistCount,
        toggleWishlist,
        compareSlugs,
        addToCompare,
        removeFromCompare,
        resetCompare,
        checkoutInfo,
        updateCheckoutInfo,
        orders,
        activeOrder,
        setActiveOrder,
        updateActiveOrder,
        placeOrder,
        formatEur,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
