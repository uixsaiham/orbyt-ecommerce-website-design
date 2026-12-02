import { asset } from '../assets';
import React, { useEffect, useState } from 'react';
import { CATALOG } from '../data/catalog';
import { RoutePath, useStore } from '../context/StoreContext';

export type BadgeTone = 'Brand' | 'Ink' | 'Sale' | 'Success' | 'Warning' | 'Neutral';

export function Badge({
  text = 'NEW',
  tone = 'Brand',
  className = '',
}: {
  text?: string;
  tone?: BadgeTone;
  className?: string;
}) {
  const toneClass =
    tone === 'Brand'
      ? 'badge-brand'
      : tone === 'Ink'
      ? 'badge-ink'
      : tone === 'Sale'
      ? 'badge-sale'
      : tone === 'Success'
      ? 'badge-success'
      : tone === 'Warning'
      ? 'badge-warning'
      : 'badge-neutral';
  return <span className={`badge t-mono-label ${toneClass} ${className}`}>{text}</span>;
}

export function Rating({
  score = '4.8',
  count = '(2,184)',
}: {
  score?: string;
  count?: string;
}) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
        <span className="svg-icon">
          <img src={asset("52ee5.svg")} alt="" width={14} height={14} />
        </span>
        <span className="svg-icon">
          <img src={asset("52ee5.svg")} alt="" width={14} height={14} />
        </span>
        <span className="svg-icon">
          <img src={asset("52ee5.svg")} alt="" width={14} height={14} />
        </span>
        <span className="svg-icon">
          <img src={asset("52ee5.svg")} alt="" width={14} height={14} />
        </span>
        <span className="svg-icon">
          <img src={asset("90b29.svg")} alt="" width={14} height={14} />
        </span>
      </div>
      <span className="t-label-s" style={{ color: 'var(--color-text-primary)' }}>
        {score}
      </span>
      <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
        {count}
      </span>
    </div>
  );
}

export function QuantityStepper({
  qty,
  onDecrement,
  onIncrement,
}: {
  qty: number;
  onDecrement: () => void;
  onIncrement: () => void;
}) {
  return (
    <div className="qty-stepper" onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        className="qty-stepper-btn"
        disabled={qty <= 1}
        onClick={onDecrement}
        aria-label="Decrease quantity"
      >
        <img src={asset("49642.svg")} alt="" width={16} height={16} />
      </button>
      <span className="t-label-l qty-stepper-value">{qty}</span>
      <button
        type="button"
        className="qty-stepper-btn"
        onClick={onIncrement}
        aria-label="Increase quantity"
      >
        <img src={asset("24881.svg")} alt="" width={16} height={16} />
      </button>
    </div>
  );
}

export interface ProductCardData {
  id: string;
  productSlug?: string;
  name: string;
  spec: string;
  price?: string;
  wasPrice?: string;
  unitPriceEur: number;
  wasPriceEur?: number;
  image: string;
  badgeText?: string;
  badgeTone?: BadgeTone;
  score?: string;
  reviewCount?: string;
  routeTo?: RoutePath;
}

export function ProductCard({ item }: { item: ProductCardData }) {
  const {
    navigate,
    addToCart,
    addToCompare,
    wishlist,
    toggleWishlist,
    formatEur,
    region,
  } = useStore();
  const slugKey = item.productSlug || item.id;
  const wished = !!wishlist[slugKey];

  const handleCardClick = () => {
    navigate(item.routeTo || `/product/${slugKey}`);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(
      {
        id: `${slugKey}-quick`,
        productSlug: slugKey,
        name: item.name,
        variantBag: item.spec,
        variantCompact: item.spec,
        unitPriceEur: item.unitPriceEur,
        image: item.image,
      },
      1,
      true
    );
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCompare(slugKey, true);
  };

  const displayPrice =
    item.price && region.code === 'SE'
      ? item.price
      : formatEur(item.unitPriceEur, false);

  const displayWasPrice =
    item.wasPriceEur !== undefined
      ? item.wasPrice && region.code === 'SE'
        ? item.wasPrice
        : formatEur(item.wasPriceEur, false)
      : item.wasPrice;

  return (
    <div className="product-card" onClick={handleCardClick}>
      <div className="product-card-media">
        <img className="product-card-img" src={item.image} alt={item.name} />
        {item.badgeText && (
          <div className="product-card-badge">
            <Badge text={item.badgeText} tone={item.badgeTone || 'Brand'} />
          </div>
        )}
        <button
          type="button"
          className="product-card-wishlist"
          aria-label="Toggle wishlist"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(slugKey);
          }}
          style={
            wished
              ? {
                  background: 'var(--color-bg-brand)',
                  boxShadow: '0 4px 12px rgba(255, 79, 31, 0.35)',
                }
              : undefined
          }
        >
          <img
            src={asset("0adb7.svg")}
            alt=""
            width={18}
            height={18}
            style={wished ? { filter: 'brightness(0) invert(1)' } : undefined}
          />
        </button>

        <div className="product-card-hover-actions">
          <button type="button" className="product-card-compare-pill t-label-s" onClick={handleCompare}>
            <img src={asset("7adea.svg")} alt="" width={14} height={14} />
            <span>Compare</span>
          </button>
          <button type="button" className="product-card-quick-add t-label-m" onClick={handleQuickAdd}>
            <span>Quick add</span>
            <img src={asset("8a652.svg")} alt="" width={18} height={18} />
          </button>
        </div>
      </div>

      <div className="product-card-info">
        <div className="product-card-swatches">
          <img src={asset("c88f6.svg")} alt="" width={14} height={14} />
          <img src={asset("e847c.svg")} alt="" width={14} height={14} />
          <img src={asset("bdeb5.svg")} alt="" width={14} height={14} />
          <span className="t-label-s" style={{ color: 'var(--color-text-secondary)' }}>
            +1
          </span>
        </div>
        <p className="t-label-l" style={{ color: 'var(--color-text-primary)' }}>
          {item.name}
        </p>
        <p className="t-mono-spec" style={{ color: 'var(--color-text-secondary)' }}>
          {item.spec}
        </p>
        <Rating score={item.score || '4.8'} count={item.reviewCount || '(2,184)'} />
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span
            className="t-price-m"
            style={{
              color: displayWasPrice ? 'var(--color-text-brand)' : 'var(--color-text-primary)',
            }}
          >
            {displayPrice}
          </span>
          {displayWasPrice && (
            <span
              className="t-body-s"
              style={{
                color: 'var(--color-text-tertiary)',
                textDecoration: 'line-through',
              }}
            >
              {displayWasPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function Header({
  theme = 'Light',
  overlayHero = false,
}: {
  theme?: 'Light' | 'Dark';
  overlayHero?: boolean;
}) {
  const {
    route,
    navigate,
    region,
    setRegionOpen,
    setMiniBagOpen,
    setSearchOpen,
    setWishlistOpen,
    setAccountOpen,
    setSupportChatOpen,
    cartCount,
    wishlistCount,
    savedItems,
    formatEur,
  } = useStore();
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDark = theme === 'Dark';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setSearchFocused(false);
      navigate('/category/all', { searchQuery: query });
    }
  };

  const quickResults = query.trim()
    ? CATALOG.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.spec.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5)
    : [];

  const totalSaved = wishlistCount + savedItems.length;

  return (
    <header className={`header-sticky ${overlayHero ? 'overlay-hero' : ''}`}>
      <div className={isDark ? 'orbyt-band-inverse-raised' : 'orbyt-band-inverse'}>
        <div className="orbyt-container header-announcement">
          <p className="t-body-s">
            Duties and taxes included · Free express shipping to 60+ countries over $99
          </p>
          <div className="header-announcement-right">
            <button
              type="button"
              className="t-label-s header-link"
              style={{ color: 'var(--color-text-inverse)' }}
              onClick={() => setSupportChatOpen(true)}
            >
              Help
            </button>
            <button
              type="button"
              className="t-label-s header-link"
              style={{ color: 'var(--color-text-inverse)' }}
              onClick={() => navigate('/track-order')}
            >
              Track order
            </button>
            <button
              type="button"
              className={`region-pill ${isDark ? 'dark' : ''}`}
              onClick={() => setRegionOpen(true)}
            >
              <span className="t-body-s">{region.flag}</span>
              <span className="t-label-s">
                {region.code} · {region.currencyBadge}
              </span>
              <img src={asset("344c8.svg")} alt="" width={14} height={14} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`header-nav-band ${isDark ? 'dark' : 'light'} ${scrolled ? 'scrolled' : ''}`}
      >
        <div className="orbyt-container header-nav">
          <div className="header-nav-left">
            <button
              type="button"
              className="brand-logo"
              onClick={() => navigate('/')}
              style={{
                color: isDark ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
              }}
            >
              <img
                src={isDark ? asset('0ad24.svg') : asset('e7856.svg')}
                alt="ORBYT"
                width={28}
                height={28}
              />
              <span className="brand-logo-wordmark">ORBYT</span>
            </button>

            <nav className="header-links">
              {[
                { label: 'Audio', to: '/category/audio' },
                { label: 'Phones', to: '/category/phones' },
                { label: 'Laptops', to: '/category/laptops' },
                { label: 'Wearables', to: '/category/wearables' },
                { label: 'Cameras', to: '/category/cameras' },
                { label: 'Gaming', to: '/category/gaming' },
              ].map((link) => {
                const isActive = route === link.to;
                return (
                  <button
                    key={link.label}
                    type="button"
                    className="header-link t-label-m"
                    style={{
                      color: isDark ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
                      textDecoration: isActive ? 'underline' : 'none',
                      textUnderlineOffset: 6,
                    }}
                    onClick={() => navigate(link.to)}
                  >
                    {link.label}
                  </button>
                );
              })}
              <button
                type="button"
                className="header-link t-label-m"
                style={{
                  color: 'var(--color-text-brand)',
                  textDecoration: route === '/category/deals' ? 'underline' : 'none',
                  textUnderlineOffset: 6,
                }}
                onClick={() => navigate('/category/deals')}
              >
                Deals
              </button>
            </nav>
          </div>

          <div className="header-nav-right">
            <div style={{ position: 'relative' }}>
              <div className={`search-bar ${isDark ? 'dark' : ''}`}>
                <img src={asset("d979b.svg")} alt="" width={18} height={18} />
                <input
                  type="text"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={handleSearchKey}
                  placeholder="Search products"
                  aria-label="Search products"
                />
                <button
                  type="button"
                  className="search-shortcut t-mono-spec"
                  onClick={() => setSearchOpen(true)}
                  title="Open search palette (⌘ K)"
                >
                  ⌘ K
                </button>
              </div>

              {searchFocused && query.trim().length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: 52,
                    right: 0,
                    width: 360,
                    borderRadius: 20,
                    background: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border-default)',
                    boxShadow: 'var(--elevation-3)',
                    padding: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    zIndex: 150,
                  }}
                >
                  {quickResults.length === 0 ? (
                    <p
                      className="t-body-s"
                      style={{ padding: '8px 10px', color: 'var(--color-text-secondary)' }}
                    >
                      No matches for &ldquo;{query}&rdquo;
                    </p>
                  ) : (
                    quickResults.map((p) => (
                      <button
                        key={p.slug}
                        type="button"
                        onMouseDown={() => {
                          setQuery('');
                          navigate(`/product/${p.slug}`);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                          padding: 8,
                          borderRadius: 12,
                          background: 'var(--color-bg-canvas)',
                          color: 'var(--color-text-primary)',
                          textAlign: 'left',
                        }}
                      >
                        <img
                          src={p.image}
                          alt={p.name}
                          style={{ width: 42, height: 42, borderRadius: 8, objectFit: 'cover' }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <p className="t-label-m">{p.name}</p>
                          <p className="t-mono-spec" style={{ color: 'var(--color-text-secondary)' }}>
                            {p.spec}
                          </p>
                        </div>
                        <span className="t-label-m">{formatEur(p.priceEur, false)}</span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label="Account and orders"
              onClick={() => setAccountOpen(true)}
              className="header-link"
            >
              <img
                src={isDark ? asset('dd79a.svg') : asset('3c28d.svg')}
                alt=""
                width={22}
                height={22}
              />
            </button>

            <button
              type="button"
              aria-label="Saved wishlist"
              onClick={() => setWishlistOpen(true)}
              className="header-link"
              style={{ position: 'relative' }}
            >
              <img
                src={isDark ? asset('b6cb0.svg') : asset('853b1.svg')}
                alt=""
                width={22}
                height={22}
              />
              {totalSaved > 0 && (
                <span
                  className="t-label-s"
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -8,
                    minWidth: 16,
                    height: 16,
                    padding: '0 4px',
                    borderRadius: 999,
                    background: 'var(--color-bg-brand)',
                    color: '#fff',
                    fontSize: 10,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {totalSaved}
                </span>
              )}
            </button>

            <button
              type="button"
              className={`bag-pill ${isDark ? 'dark' : ''}`}
              onClick={() => setMiniBagOpen(true)}
              aria-label="Open bag"
            >
              <img
                src={isDark ? asset('ecd6b.svg') : asset('68df4.svg')}
                alt=""
                width={18}
                height={18}
              />
              <span className="t-label-s">{cartCount}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { navigate, setInfoSheetTopic, setSupportChatOpen, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="orbyt-band-inverse">
      <div className="orbyt-container footer-inner">
        <div className="footer-top">
          <div className="footer-newsletter">
            <div className="t-h2" style={{ color: 'var(--color-text-inverse)' }}>
              <p>Early access to drops,</p>
              <p>not your inbox.</p>
            </div>
            <form
              className="footer-newsletter-form"
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                setSubscribed(true);
                setEmail('');
                showToast('Subscribed to ORBYT early drops');
              }}
            >
              <input
                type="email"
                required
                className="footer-email-input t-body-m"
                placeholder={subscribed ? 'Thanks — you’re on the list' : 'you@example.com'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-brand btn-l">
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <p className="t-mono-label" style={{ color: 'var(--color-text-tertiary)' }}>
                SHOP
              </p>
              {[
                { label: 'Audio', to: '/category/audio' },
                { label: 'Phones', to: '/category/phones' },
                { label: 'Laptops', to: '/category/laptops' },
                { label: 'Wearables', to: '/category/wearables' },
                { label: 'Cameras', to: '/category/cameras' },
                { label: 'Refurbished', to: '/product/halo-one-refurbished' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="t-body-m header-link"
                  style={{ color: 'var(--color-text-inverse)', textAlign: 'left' }}
                  onClick={() => navigate(item.to)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="footer-col">
              <p className="t-mono-label" style={{ color: 'var(--color-text-tertiary)' }}>
                SUPPORT
              </p>
              <button
                type="button"
                className="t-body-m header-link"
                style={{ color: 'var(--color-text-inverse)', textAlign: 'left' }}
                onClick={() => navigate('/track-order')}
              >
                Track order
              </button>
              {['Returns', 'Warranty', 'Shipping & duties'].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className="t-body-m header-link"
                  style={{ color: 'var(--color-text-inverse)', textAlign: 'left' }}
                  onClick={() => setInfoSheetTopic(topic)}
                >
                  {topic}
                </button>
              ))}
              <button
                type="button"
                className="t-body-m header-link"
                style={{ color: 'var(--color-text-inverse)', textAlign: 'left' }}
                onClick={() => setSupportChatOpen(true)}
              >
                Contact
              </button>
            </div>

            <div className="footer-col">
              <p className="t-mono-label" style={{ color: 'var(--color-text-tertiary)' }}>
                COMPANY
              </p>
              {['About', 'Stores', 'Careers', 'Sustainability', 'Press'].map((item) => (
                <button
                  key={item}
                  type="button"
                  className="t-body-m header-link"
                  style={{ color: 'var(--color-text-inverse)', textAlign: 'left' }}
                  onClick={() => setInfoSheetTopic(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="footer-wordmark">ORBYT</p>

        <div className="footer-bottom">
          <p className="t-body-s" style={{ color: 'var(--color-text-tertiary)' }}>
            © 2026 ORBYT Electronics. Concept project by Saiham Hossain.
          </p>
          <div className="payment-badges">
            {['VISA', 'MASTERCARD', 'AMEX', 'PAYPAL', 'APPLE PAY', 'KLARNA'].map((p) => (
              <span key={p} className="payment-badge t-mono-label">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function CheckoutStepsBar({
  step,
  backLabel,
  backTo,
  showSideControls = true,
}: {
  step: 1 | 2 | 3 | 4;
  backLabel?: string;
  backTo?: RoutePath;
  showSideControls?: boolean;
}) {
  const { navigate } = useStore();
  const steps = [
    { num: 1, label: 'Bag', to: '/bag' },
    { num: 2, label: 'Shipping', to: '/checkout/shipping' },
    { num: 3, label: 'Payment', to: '/checkout/payment' },
    { num: 4, label: 'Review', to: '/order-confirmed' },
  ];

  return (
    <div
      className="orbyt-band-surface"
      style={{
        position: 'sticky',
        top: 128,
        zIndex: 90,
        background: 'rgba(255, 255, 255, 0.94)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--color-border-default)',
        borderBottom: '1px solid var(--color-border-default)',
      }}
    >
      <div
        className="orbyt-container"
        style={{
          padding: '22px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            width: 200,
            opacity: showSideControls ? 1 : 0,
            pointerEvents: showSideControls ? 'auto' : 'none',
          }}
        >
          {backLabel && backTo && (
            <button
              type="button"
              onClick={() => navigate(backTo)}
              className="t-label-m header-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <img src={asset("7d069.svg")} alt="" width={16} height={16} />
              <span>{backLabel}</span>
            </button>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {steps.map((s, idx) => {
            const isCompleted = s.num < step;
            const isActive = s.num === step;
            return (
              <React.Fragment key={s.num}>
                <button
                  type="button"
                  onClick={() => navigate(s.to)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
                >
                  <span
                    className="t-label-s"
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 999,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: isCompleted
                        ? 'var(--color-bg-inverse)'
                        : isActive
                        ? 'var(--color-bg-brand)'
                        : 'var(--color-bg-subtle)',
                      color:
                        isCompleted || isActive
                          ? 'var(--color-text-inverse)'
                          : 'var(--color-text-secondary)',
                    }}
                  >
                    {isCompleted ? '✓' : s.num}
                  </span>
                  <span
                    className="t-label-m"
                    style={{
                      color:
                        isCompleted || isActive
                          ? 'var(--color-text-primary)'
                          : 'var(--color-text-tertiary)',
                    }}
                  >
                    {s.label}
                  </span>
                </button>
                {idx < steps.length - 1 && (
                  <span
                    style={{
                      width: 40,
                      height: 1.5,
                      background: isCompleted
                        ? 'var(--color-bg-inverse)'
                        : 'var(--color-bg-subtle)',
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div
          style={{
            width: 200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: 8,
            opacity: showSideControls ? 1 : 0,
          }}
        >
          <img src={asset("4351d.svg")} alt="" width={16} height={16} />
          <span className="t-label-m">Secure checkout</span>
        </div>
      </div>
    </div>
  );
}

export function CheckoutFooter() {
  const { setInfoSheetTopic, setSupportChatOpen } = useStore();
  return (
    <footer className="orbyt-band-inverse" style={{ marginTop: 'auto' }}>
      <div
        className="orbyt-container"
        style={{
          padding: '28px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {['Shipping & duties', 'Returns', 'Privacy', 'Terms'].map((link) => (
            <button
              key={link}
              type="button"
              className="t-body-s header-link"
              style={{ color: 'var(--color-text-inverse)' }}
              onClick={() => setInfoSheetTopic(link)}
            >
              {link}
            </button>
          ))}
          <button
            type="button"
            className="t-body-s header-link"
            style={{ color: 'var(--color-text-inverse)' }}
            onClick={() => setSupportChatOpen(true)}
          >
            Help center
          </button>
        </div>
        <div className="payment-badges">
          {['VISA', 'MASTERCARD', 'AMEX', 'PAYPAL', 'KLARNA', 'SWISH'].map((p) => (
            <span
              key={p}
              className="t-mono-label"
              style={{
                border: '1px solid var(--color-text-tertiary)',
                borderRadius: 6,
                padding: '4px 8px',
                color: 'var(--color-text-tertiary)',
              }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}

export function CheckoutSideSummary() {
  const {
    cart,
    region,
    subtotalEur,
    discountEur,
    tradeInCreditEur,
    shippingEur,
    totalEur,
    promoCode,
    formatEur,
    navigate,
  } = useStore();

  return (
    <aside
      className="sticky-below-stepper"
      style={{
        width: 420,
        flexShrink: 0,
        background: 'var(--color-bg-surface)',
        borderRadius: 24,
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <h3 className="t-h4">In your bag</h3>
        <button
          type="button"
          className="t-label-s"
          style={{ textDecoration: 'underline' }}
          onClick={() => navigate('/bag')}
        >
          Edit
        </button>
      </div>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%' }}
        >
          <div style={{ position: 'relative', width: 64, height: 64, flexShrink: 0 }}>
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: 64,
                height: 64,
                borderRadius: 14,
                objectFit: 'cover',
                background: 'var(--color-bg-subtle)',
              }}
            />
            <span
              className="t-label-s"
              style={{
                position: 'absolute',
                top: -6,
                left: 48,
                width: 22,
                height: 22,
                borderRadius: 999,
                background: 'var(--color-bg-inverse)',
                color: 'var(--color-text-inverse)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {item.qty}
            </span>
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <p className="t-label-m">{item.name}</p>
            <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
              {item.variantCompact}
            </p>
          </div>
          <p className="t-label-m">{formatEur(item.unitPriceEur * item.qty)}</p>
        </div>
      ))}

      <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
          Subtotal
        </span>
        <span className="t-label-m">{formatEur(subtotalEur)}</span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
          {shippingEur > 0 ? 'Priority shipping' : 'Express shipping'}
        </span>
        <span
          className="t-label-m"
          style={{
            color:
              shippingEur > 0 ? 'var(--color-text-primary)' : 'var(--color-text-success)',
          }}
        >
          {shippingEur > 0 ? formatEur(shippingEur) : 'Free'}
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
          Duties and VAT (DDP)
        </span>
        <span className="t-label-m">Included</span>
      </div>

      {discountEur > 0 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
            {promoCode}
          </span>
          <span className="t-label-m" style={{ color: 'var(--color-text-brand)' }}>
            − {formatEur(discountEur)}
          </span>
        </div>
      )}

      {tradeInCreditEur > 0 && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
            Trade-in credit
          </span>
          <span className="t-label-m" style={{ color: 'var(--color-text-brand)' }}>
            − {formatEur(tradeInCreditEur)}
          </span>
        </div>
      )}

      <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <span className="t-label-l">Total · {region.currencyCode}</span>
        <span className="t-price-l">{formatEur(totalEur)}</span>
      </div>

      <div
        style={{
          background: 'var(--color-bg-info-soft)',
          borderRadius: 14,
          padding: 14,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 10,
        }}
      >
        <img src={asset("c4038.svg")} alt="" width={18} height={18} style={{ flexShrink: 0 }} />
        <p className="t-body-s" style={{ color: 'var(--color-text-primary)' }}>
          Shipped DDP from our Rotterdam hub. Nothing extra to pay at delivery.
        </p>
      </div>
    </aside>
  );
}
