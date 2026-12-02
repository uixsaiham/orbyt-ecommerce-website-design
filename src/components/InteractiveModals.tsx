import { asset } from '../assets';
import React, { useEffect, useState } from 'react';
import { CATALOG, getProductBySlug } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function SearchCommandModalOverlay() {
  const { isSearchOpen, setSearchOpen, navigate, addToCart, formatEur } = useStore();
  const [query, setQuery] = useState('');

  if (!isSearchOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? CATALOG.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.spec.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q)
      )
    : CATALOG.slice(0, 6);

  return (
    <div className="overlay-scrim" onClick={() => setSearchOpen(false)}>
      <div
        className="region-modal"
        style={{ width: 680, gap: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="search-bar" style={{ flex: 1, width: 'auto', height: 50 }}>
            <img src={asset("d979b.svg")} alt="" width={18} height={18} />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  navigate('/category/all', { searchQuery: query });
                }
              }}
              placeholder="Search headphones, phones, laptops, cameras, keyboards…"
              style={{ fontSize: 16 }}
            />
            {query && (
              <button
                type="button"
                className="t-label-s"
                style={{ color: 'var(--color-text-secondary)' }}
                onClick={() => setQuery('')}
              >
                Clear
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              background: 'var(--color-bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <img src={asset("e280e.svg")} alt="" width={18} height={18} />
          </button>
        </div>

        {/* Category Quick Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          {[
            { label: 'All products', slug: 'all' },
            { label: 'Audio', slug: 'audio' },
            { label: 'Phones', slug: 'phones' },
            { label: 'Laptops', slug: 'laptops' },
            { label: 'Wearables', slug: 'wearables' },
            { label: 'Cameras', slug: 'cameras' },
            { label: 'Gaming', slug: 'gaming' },
            { label: 'Deals', slug: 'deals' },
          ].map((c) => (
            <button
              key={c.slug}
              type="button"
              className="t-label-s"
              onClick={() => navigate(`/category/${c.slug}`)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                background: 'var(--color-bg-canvas)',
                border: '1px solid var(--color-border-default)',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Product Results */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 380, overflowY: 'auto' }}>
          <span className="t-mono-label" style={{ color: 'var(--color-text-secondary)' }}>
            {q ? `RESULTS (${matches.length})` : 'POPULAR PRODUCTS'}
          </span>

          {matches.length === 0 ? (
            <div style={{ padding: '28px 0', textAlign: 'center' }}>
              <p className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                No products matched &ldquo;{query}&rdquo;. Try &ldquo;Halo&rdquo;, &ldquo;Laptop&rdquo;, or &ldquo;ANC&rdquo;.
              </p>
            </div>
          ) : (
            matches.map((p) => (
              <div
                key={p.slug}
                onClick={() => navigate(`/product/${p.slug}`)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: 10,
                  borderRadius: 16,
                  background: 'var(--color-bg-canvas)',
                  cursor: 'pointer',
                }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 12,
                    objectFit: 'cover',
                    background: 'var(--color-bg-subtle)',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p className="t-label-l">{p.name}</p>
                  <p className="t-mono-spec" style={{ color: 'var(--color-text-secondary)' }}>
                    {p.spec}
                  </p>
                </div>
                <span className="t-price-m">{formatEur(p.priceEur, false)}</span>
                <button
                  type="button"
                  className="btn btn-primary btn-m"
                  style={{ padding: '8px 14px' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSearchOpen(false);
                    addToCart(
                      {
                        id: `${p.slug}-quick`,
                        productSlug: p.slug,
                        name: p.name,
                        variantBag: `${p.finishes[0]?.label || 'Standard'} · ${p.models[0]?.label || 'Standard'}`,
                        variantCompact: p.finishes[0]?.label || 'Standard',
                        unitPriceEur: p.priceEur,
                        image: p.image,
                      },
                      1,
                      true
                    );
                  }}
                >
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export function WishlistDrawerOverlay() {
  const {
    isWishlistOpen,
    setWishlistOpen,
    wishlist,
    toggleWishlist,
    savedItems,
    moveSavedToCart,
    removeSavedItem,
    addToCart,
    navigate,
    formatEur,
  } = useStore();

  if (!isWishlistOpen) return null;

  const wishedProducts = CATALOG.filter((p) => wishlist[p.slug]);
  const totalSavedCount = wishedProducts.length + savedItems.length;

  return (
    <div className="overlay-scrim drawer-mode" onClick={() => setWishlistOpen(false)}>
      <div className="bag-drawer" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--color-border-default)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <h2 className="t-h3">Saved items</h2>
            <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
              {totalSavedCount} {totalSavedCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              background: 'var(--color-bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={asset("e280e.svg")} alt="" width={18} height={18} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {totalSavedCount === 0 ? (
            <div style={{ padding: '48px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <p className="t-h4">Nothing saved yet</p>
              <p className="t-body-s" style={{ color: 'var(--color-text-secondary)', maxWidth: 280 }}>
                Tap the heart icon on any product or &ldquo;Save for later&rdquo; in your bag to keep items here.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-m"
                onClick={() => navigate('/category/audio')}
              >
                Browse Audio
              </button>
            </div>
          ) : (
            <>
              {savedItems.map((item) => (
                <div
                  key={`saved-${item.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: 14,
                    borderRadius: 18,
                    background: 'var(--color-bg-canvas)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 72, height: 72, borderRadius: 12, objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="t-label-m">{item.name}</p>
                    <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                      {item.variantCompact}
                    </p>
                    <p className="t-price-m" style={{ marginTop: 4 }}>
                      {formatEur(item.unitPriceEur)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-m"
                      style={{ padding: '8px 14px' }}
                      onClick={() => moveSavedToCart(item.id)}
                    >
                      Move to bag
                    </button>
                    <button
                      type="button"
                      className="t-label-s"
                      style={{ color: 'var(--color-text-secondary)' }}
                      onClick={() => removeSavedItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              {wishedProducts.map((p) => (
                <div
                  key={p.slug}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    padding: 14,
                    borderRadius: 18,
                    background: 'var(--color-bg-canvas)',
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    onClick={() => navigate(`/product/${p.slug}`)}
                    style={{ width: 72, height: 72, borderRadius: 12, objectFit: 'cover', cursor: 'pointer' }}
                  />
                  <div
                    style={{ flex: 1, minWidth: 0, cursor: 'pointer' }}
                    onClick={() => navigate(`/product/${p.slug}`)}
                  >
                    <p className="t-label-m">{p.name}</p>
                    <p className="t-mono-spec" style={{ color: 'var(--color-text-secondary)' }}>
                      {p.spec}
                    </p>
                    <p className="t-price-m" style={{ marginTop: 4 }}>
                      {formatEur(p.priceEur, false)}
                    </p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-m"
                      style={{ padding: '8px 14px' }}
                      onClick={() => {
                        setWishlistOpen(false);
                        addToCart(
                          {
                            id: `${p.slug}-wish`,
                            productSlug: p.slug,
                            name: p.name,
                            variantBag: `${p.finishes[0]?.label || 'Standard'} · ${p.models[0]?.label || 'Standard'}`,
                            variantCompact: p.finishes[0]?.label || 'Standard',
                            unitPriceEur: p.priceEur,
                            image: p.image,
                          },
                          1,
                          true
                        );
                      }}
                    >
                      Add to bag
                    </button>
                    <button
                      type="button"
                      className="t-label-s"
                      style={{ color: 'var(--color-text-secondary)' }}
                      onClick={() => toggleWishlist(p.slug)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        <div style={{ padding: '20px 28px', background: 'var(--color-bg-canvas)', display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="btn btn-outline btn-l"
            style={{ flex: 1 }}
            onClick={() => navigate('/compare')}
          >
            Compare audio
          </button>
          <button
            type="button"
            className="btn btn-brand btn-l"
            style={{ flex: 1 }}
            onClick={() => navigate('/bag')}
          >
            Go to bag
          </button>
        </div>
      </div>
    </div>
  );
}

export function AccountDrawerOverlay() {
  const {
    isAccountOpen,
    setAccountOpen,
    orders,
    setActiveOrder,
    navigate,
    checkoutInfo,
    updateCheckoutInfo,
    formatEur,
    showToast,
  } = useStore();
  const [serialInput, setSerialInput] = useState('');
  const [registeredDevices, setRegisteredDevices] = useState<string[]>([
    'Halo One Wireless · SN-ORB-884120 (Active until Dec 2028)',
  ]);

  if (!isAccountOpen) return null;

  const handleRegisterSerial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serialInput.trim()) return;
    setRegisteredDevices((prev) => [
      `ORBYT Device · ${serialInput.trim().toUpperCase()} (2-year global warranty active)`,
      ...prev,
    ]);
    setSerialInput('');
    showToast('2-year global warranty registered!');
  };

  return (
    <div className="overlay-scrim drawer-mode" onClick={() => setAccountOpen(false)}>
      <div className="bag-drawer" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--color-border-default)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              ORBYT ID
            </span>
            <h2 className="t-h3">
              {checkoutInfo.firstName} {checkoutInfo.lastName}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setAccountOpen(false)}
            aria-label="Close account"
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              background: 'var(--color-bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={asset("e280e.svg")} alt="" width={18} height={18} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Profile Details */}
          <div style={{ background: 'var(--color-bg-canvas)', borderRadius: 18, padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-secondary)' }}>
              DEFAULT SHIPPING &amp; CONTACT
            </span>
            <input
              type="email"
              value={checkoutInfo.email}
              onChange={(e) => updateCheckoutInfo({ email: e.target.value })}
              className="t-body-s"
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--color-bg-surface)',
                border: '1px solid var(--color-border-default)',
              }}
            />
            <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
              {checkoutInfo.street}, {checkoutInfo.postalCode} {checkoutInfo.city}
            </p>
          </div>

          {/* Orders List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-secondary)' }}>
              YOUR ORDERS ({orders.length})
            </span>
            {orders.map((ord) => (
              <div
                key={ord.orderNumber}
                style={{
                  border: '1px solid var(--color-border-default)',
                  borderRadius: 18,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                    {ord.orderNumber}
                  </span>
                  <span className="t-price-m">{formatEur(ord.totalEur)}</span>
                </div>
                <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                  {ord.items.map((i) => `${i.qty}× ${i.name}`).join(' · ')}
                </p>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-m"
                    style={{ flex: 1, padding: '10px 14px' }}
                    onClick={() => {
                      setActiveOrder(ord);
                      navigate('/track-order');
                    }}
                  >
                    Track package
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-m"
                    style={{ flex: 1, padding: '10px 14px' }}
                    onClick={() => {
                      setActiveOrder(ord);
                      navigate('/order-confirmed');
                    }}
                  >
                    Order receipt
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Warranty Registration */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-secondary)' }}>
              2-YEAR GLOBAL WARRANTY
            </span>
            {registeredDevices.map((d) => (
              <div
                key={d}
                style={{
                  padding: '10px 14px',
                  borderRadius: 12,
                  background: 'var(--color-bg-success-soft)',
                  color: 'var(--color-text-success)',
                }}
                className="t-label-s"
              >
                ✓ {d}
              </div>
            ))}
            <form onSubmit={handleRegisterSerial} style={{ display: 'flex', gap: 8 }}>
              <input
                type="text"
                value={serialInput}
                onChange={(e) => setSerialInput(e.target.value)}
                placeholder="Enter device serial (e.g. ORB-99201)"
                className="t-body-s"
                style={{
                  flex: 1,
                  height: 42,
                  padding: '0 14px',
                  borderRadius: 999,
                  border: '1px solid var(--color-border-default)',
                }}
              />
              <button type="submit" className="btn btn-outline btn-m">
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FilmModalOverlay() {
  const { isFilmOpen, setFilmOpen, navigate } = useStore();
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(24);
  const [chapter, setChapter] = useState(0);

  const chapters = [
    {
      title: '01 · City mode, on.',
      caption: '8 microphones sample street & metro noise 200 times per second.',
      img: asset('c55bc.png'),
    },
    {
      title: '02 · Silence, reshaped.',
      caption: '40 mm beryllium-coated drivers keep sub-bass tight even at −32 dB ANC.',
      img: asset('308f5.png'),
    },
    {
      title: '03 · Three finishes. 60 hours.',
      caption: 'Graphite, Porcelain, and Signal — engineered for a full week of travel.',
      img: asset('96af7.png'),
    },
  ];

  useEffect(() => {
    if (!isFilmOpen || !playing) return;
    const id = window.setInterval(() => {
      setProgress((p) => {
        const next = p >= 100 ? 0 : p + 1;
        setChapter(next < 34 ? 0 : next < 68 ? 1 : 2);
        return next;
      });
    }, 180);
    return () => window.clearInterval(id);
  }, [isFilmOpen, playing]);

  if (!isFilmOpen) return null;

  const active = chapters[chapter];

  return (
    <div className="overlay-scrim" onClick={() => setFilmOpen(false)}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 880,
          maxWidth: 'calc(100vw - 32px)',
          borderRadius: 28,
          background: 'var(--color-bg-inverse)',
          color: 'var(--color-text-inverse)',
          overflow: 'hidden',
          boxShadow: 'var(--elevation-3)',
        }}
      >
        <div style={{ position: 'relative', height: 460, overflow: 'hidden' }}>
          <img
            src={active.img}
            alt={active.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              transition: 'opacity 0.3s ease',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(14,15,18,0.92) 0%, rgba(14,15,18,0.18) 55%, rgba(14,15,18,0.5) 100%)',
            }}
          />
          <button
            type="button"
            onClick={() => setFilmOpen(false)}
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              width: 40,
              height: 40,
              borderRadius: 999,
              background: 'rgba(255,255,255,0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={asset("e280e.svg")} alt="Close" width={18} height={18} />
          </button>

          <div style={{ position: 'absolute', left: 32, right: 32, bottom: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              THE HALO FILM · {playing ? 'PLAYING' : 'PAUSED'}
            </span>
            <h2 className="t-h2">{active.title}</h2>
            <p className="t-body-m" style={{ color: 'var(--color-text-tertiary)' }}>
              {active.caption}
            </p>

            {/* Scrubber */}
            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={(e) => {
                const v = Number(e.target.value);
                setProgress(v);
                setChapter(v < 34 ? 0 : v < 68 ? 1 : 2);
              }}
              style={{ width: '100%', accentColor: '#FF4F1F', cursor: 'pointer' }}
            />

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-outline-inverse btn-m"
                  onClick={() => setPlaying((p) => !p)}
                >
                  {playing ? 'Pause' : 'Play'}
                </button>
                {chapters.map((c, idx) => (
                  <button
                    key={c.title}
                    type="button"
                    className="t-label-s"
                    onClick={() => {
                      setChapter(idx);
                      setProgress(idx * 34);
                    }}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 999,
                      background: chapter === idx ? 'var(--color-bg-brand)' : 'rgba(255,255,255,0.12)',
                      color: '#fff',
                    }}
                  >
                    Chapter {idx + 1}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-brand btn-m"
                onClick={() => navigate('/product/halo-one')}
              >
                Shop Halo One
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TradeInModalOverlay() {
  const {
    isTradeInOpen,
    setTradeInOpen,
    tradeInCreditEur,
    setTradeInCreditEur,
    formatEur,
    showToast,
    navigate,
  } = useStore();
  const [deviceType, setDeviceType] = useState<'Headphones' | 'Phone' | 'Laptop' | 'Watch'>('Headphones');
  const [condition, setCondition] = useState<'Flawless' | 'Good' | 'Working'>('Flawless');

  if (!isTradeInOpen) return null;

  const baseMap = { Headphones: 110, Phone: 190, Laptop: 190, Watch: 95 };
  const multMap = { Flawless: 1, Good: 0.78, Working: 0.52 };
  const estimatedEur = Math.round(baseMap[deviceType] * multMap[condition]);

  return (
    <div className="overlay-scrim" onClick={() => setTradeInOpen(false)}>
      <div className="region-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              TRADE IN, LEVEL UP
            </span>
            <h2 className="t-h3">Instant trade-in estimate</h2>
          </div>
          <button
            type="button"
            onClick={() => setTradeInOpen(false)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              background: 'var(--color-bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={asset("e280e.svg")} alt="" width={18} height={18} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="t-label-m">1. What are you trading in?</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(['Headphones', 'Phone', 'Laptop', 'Watch'] as const).map((t) => (
              <button
                key={t}
                type="button"
                className="t-label-m"
                onClick={() => setDeviceType(t)}
                style={{
                  flex: 1,
                  padding: '12px 14px',
                  borderRadius: 14,
                  background: deviceType === t ? 'var(--color-bg-inverse)' : 'var(--color-bg-canvas)',
                  color: deviceType === t ? '#fff' : 'var(--color-text-primary)',
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span className="t-label-m">2. Device condition</span>
          <div style={{ display: 'flex', gap: 8 }}>
            {(['Flawless', 'Good', 'Working'] as const).map((c) => (
              <button
                key={c}
                type="button"
                className="t-label-m"
                onClick={() => setCondition(c)}
                style={{
                  flex: 1,
                  padding: '12px 14px',
                  borderRadius: 14,
                  border: condition === c ? '2px solid var(--color-border-strong)' : '1px solid var(--color-border-default)',
                  background: 'var(--color-bg-surface)',
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            background: 'var(--color-bg-brand-soft)',
            borderRadius: 20,
            padding: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              INSTANT CREDIT
            </span>
            <p className="t-body-s" style={{ color: 'var(--color-text-secondary)', marginTop: 2 }}>
              Prepaid return kit included with your new order
            </p>
          </div>
          <span className="t-price-l">{formatEur(estimatedEur, false)}</span>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {tradeInCreditEur > 0 && (
            <button
              type="button"
              className="btn btn-outline btn-l"
              onClick={() => {
                setTradeInCreditEur(0);
                setTradeInOpen(false);
                showToast('Trade-in credit removed');
              }}
            >
              Remove credit
            </button>
          )}
          <button
            type="button"
            className="btn btn-brand btn-l"
            style={{ flex: 1 }}
            onClick={() => {
              setTradeInCreditEur(estimatedEur);
              setTradeInOpen(false);
              showToast(`${formatEur(estimatedEur, false)} trade-in credit applied to bag!`);
              navigate('/bag');
            }}
          >
            Apply {formatEur(estimatedEur, false)} credit to bag
          </button>
        </div>
      </div>
    </div>
  );
}

export function ArPreviewModalOverlay() {
  const { arProductSlug, setArProductSlug } = useStore();
  const [angle, setAngle] = useState(0);
  const [lighting, setLighting] = useState<'studio' | 'warm' | 'night'>('studio');

  if (!arProductSlug) return null;
  const product = getProductBySlug(arProductSlug);

  const bgMap = {
    studio: 'radial-gradient(circle at 50% 45%, #ffffff 0%, #e7e5df 100%)',
    warm: 'radial-gradient(circle at 50% 45%, #fff2e6 0%, #ded0c1 100%)',
    night: 'radial-gradient(circle at 50% 45%, #2a2d36 0%, #0e0f12 100%)',
  };

  return (
    <div className="overlay-scrim" onClick={() => setArProductSlug(null)}>
      <div
        className="region-modal"
        style={{ width: 620 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              AR STUDIO PREVIEW · 1:1 SCALE
            </span>
            <h2 className="t-h3">{product.name}</h2>
          </div>
          <button
            type="button"
            onClick={() => setArProductSlug(null)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              background: 'var(--color-bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={asset("e280e.svg")} alt="" width={18} height={18} />
          </button>
        </div>

        <div
          style={{
            height: 320,
            borderRadius: 24,
            background: bgMap[lighting],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
            perspective: 900,
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: 260,
              height: 260,
              objectFit: 'contain',
              transform: `rotateY(${angle}deg) scale(1.04)`,
              transition: 'transform 0.12s ease-out',
              borderRadius: 20,
            }}
          />
          <div style={{ position: 'absolute', bottom: 14, left: 16, right: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 6 }}>
              {(['studio', 'warm', 'night'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLighting(mode)}
                  className="t-label-s"
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    background: lighting === mode ? 'var(--color-bg-brand)' : 'rgba(255,255,255,0.85)',
                    color: lighting === mode ? '#fff' : '#0e0f12',
                    textTransform: 'capitalize',
                  }}
                >
                  {mode} light
                </button>
              ))}
            </div>
            <span
              className="t-mono-spec"
              style={{
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(14,15,18,0.75)',
                color: '#fff',
              }}
            >
              {angle}° tilt
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="t-label-s" style={{ color: 'var(--color-text-secondary)' }}>
            Drag to rotate 3D perspective
          </span>
          <input
            type="range"
            min={-45}
            max={45}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            style={{ width: '100%', accentColor: '#0E0F12', cursor: 'pointer' }}
          />
        </div>

        <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
          On iOS / Android with ARKit or ARCore, open <strong style={{ color: 'var(--color-text-primary)' }}>orbyt.studio/ar/{product.slug}</strong> to place {product.name} on your desk at true physical dimensions.
        </p>
      </div>
    </div>
  );
}

export function SupportChatOverlay() {
  const { isSupportChatOpen, setSupportChatOpen, activeOrder, region } = useStore();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    {
      from: 'bot',
      text: `Hi! Welcome to ORBYT 24/7 Support (${region.country}). How can we help with your gear or order ${activeOrder.orderNumber}?`,
    },
  ]);

  if (!isSupportChatOpen) return null;

  const replyFor = (userText: string) => {
    const low = userText.toLowerCase();
    if (low.includes('order') || low.includes('track') || low.includes('where')) {
      return `Order ${activeOrder.orderNumber} (${activeOrder.trackingCode}) cleared customs DDP and is on schedule for delivery to ${activeOrder.customer.city}.`;
    }
    if (low.includes('return') || low.includes('refund')) {
      return `Every ORBYT order includes 30-day free returns with a prepaid ${region.country} courier label — zero restocking fees.`;
    }
    if (low.includes('duty') || low.includes('vat') || low.includes('tax')) {
      return `All prices in ${region.currencyCode} include duties and VAT (DDP) from our Rotterdam hub. You will never pay extra at delivery.`;
    }
    return `Got it — I've noted "${userText}" on your ticket for ${activeOrder.customer.email}. An acoustic specialist is right here if you need anything else!`;
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: replyFor(trimmed) },
    ]);
    setInput('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        right: 24,
        bottom: 24,
        width: 380,
        maxWidth: 'calc(100vw - 32px)',
        borderRadius: 24,
        background: 'var(--color-bg-surface)',
        border: '1px solid var(--color-border-default)',
        boxShadow: 'var(--elevation-3)',
        zIndex: 1100,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          padding: '16px 20px',
          background: 'var(--color-bg-inverse)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
            LIVE · 24/7 CONCIERGE
          </span>
          <p className="t-label-l">ORBYT Support</p>
        </div>
        <button
          type="button"
          onClick={() => setSupportChatOpen(false)}
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img src={asset("e280e.svg")} alt="Close" width={14} height={14} />
        </button>
      </div>

      <div
        style={{
          padding: 16,
          height: 260,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          background: 'var(--color-bg-canvas)',
        }}
      >
        {messages.map((m, idx) => (
          <div
            key={idx}
            className="t-body-s"
            style={{
              alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '85%',
              padding: '10px 14px',
              borderRadius: 16,
              background: m.from === 'user' ? 'var(--color-bg-brand)' : 'var(--color-bg-surface)',
              color: m.from === 'user' ? '#fff' : 'var(--color-text-primary)',
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div style={{ padding: '10px 14px 6px', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {['Where is my order?', 'Duties & VAT', '30-day return label'].map((chip) => (
          <button
            key={chip}
            type="button"
            className="t-label-s"
            onClick={() => sendMessage(chip)}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              background: 'var(--color-bg-subtle)',
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        style={{ padding: 12, display: 'flex', gap: 8 }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a message…"
          className="t-body-s"
          style={{
            flex: 1,
            height: 40,
            padding: '0 14px',
            borderRadius: 999,
            border: '1px solid var(--color-border-default)',
          }}
        />
        <button type="submit" className="btn btn-primary btn-m" style={{ padding: '0 16px' }}>
          Send
        </button>
      </form>
    </div>
  );
}

const INFO_TOPICS: Record<string, { badge: string; title: string; body: string }> = {
  Returns: {
    badge: '30-DAY FREE RETURNS',
    title: 'Try it at home for 30 days.',
    body: 'Every ORBYT product ships with a prepaid local courier return label in 60+ countries. Return in original packaging within 30 days for a full refund to your original payment method within 48 hours of scan.',
  },
  Warranty: {
    badge: '2-YEAR GLOBAL WARRANTY',
    title: 'Covered in 40 service hubs worldwide.',
    body: 'All ORBYT hardware includes a 2-year international manufacturer warranty covering acoustic drivers, batteries, hinges, and electronics — serviced locally without cross-border shipping delays.',
  },
  'Shipping & duties': {
    badge: 'DELIVERED DUTY PAID (DDP)',
    title: 'Local prices. Zero fees at the door.',
    body: 'We ship Express from regional hubs in Rotterdam, London, New Jersey, and Tokyo. Duties, VAT, and customs clearance are calculated upfront and included in your total.',
  },
  About: {
    badge: 'ABOUT ORBYT',
    title: 'Industrial precision for everyday listening.',
    body: 'Founded in Stockholm, ORBYT designs tactile, repairable personal electronics with modular cushions, replaceable batteries, and studio-grade acoustic tuning.',
  },
  Stores: {
    badge: 'FLAGSHIP SPACES',
    title: 'Experience ORBYT in person.',
    body: 'Visit our listening rooms in Stockholm (Biblioteksgatan 11), London (Soho), Berlin (Mitte), New York (SoHo), and Tokyo (Aoyama) for private ANC demos and same-day battery servicing.',
  },
  Careers: {
    badge: 'CAREERS',
    title: 'Build calm hardware with us.',
    body: 'We are hiring Acoustic DSP Engineers, Industrial Designers, and Embedded Rust Firmware Engineers in Stockholm and Berlin.',
  },
  Sustainability: {
    badge: 'SUSTAINABILITY',
    title: '100% recycled aluminium. Modular by design.',
    body: 'Every Halo One headband and Aero 14 chassis uses hydro-smelted recycled aluminium, magnetic user-replaceable wear parts, and plastic-free moulded fibre packaging.',
  },
  Press: {
    badge: 'PRESS KIT',
    title: 'Press & media enquiries.',
    body: 'Download high-resolution studio renders, spec sheets, and review unit requests via press@orbyt.studio.',
  },
  Privacy: {
    badge: 'PRIVACY POLICY',
    title: 'Your acoustic & order data stays yours.',
    body: 'ORBYT complies strictly with EU GDPR. Companion app EQ and ANC telemetry never leave your device unless you opt in to diagnostics.',
  },
  Terms: {
    badge: 'TERMS OF SALE',
    title: 'Transparent global commerce terms.',
    body: 'All consumer purchases include statutory local consumer rights in addition to ORBYT’s 30-day return guarantee and 2-year global warranty.',
  },
};

export function InfoSheetModalOverlay() {
  const { infoSheetTopic, setInfoSheetTopic, setAccountOpen } = useStore();
  if (!infoSheetTopic) return null;

  const content = INFO_TOPICS[infoSheetTopic] || INFO_TOPICS.About;

  return (
    <div className="overlay-scrim" onClick={() => setInfoSheetTopic(null)}>
      <div className="region-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              {content.badge}
            </span>
            <h2 className="t-h3">{content.title}</h2>
          </div>
          <button
            type="button"
            onClick={() => setInfoSheetTopic(null)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 999,
              background: 'var(--color-bg-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img src={asset("e280e.svg")} alt="" width={18} height={18} />
          </button>
        </div>

        <p className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
          {content.body}
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          {infoSheetTopic === 'Warranty' && (
            <button
              type="button"
              className="btn btn-outline btn-m"
              onClick={() => {
                setInfoSheetTopic(null);
                setAccountOpen(true);
              }}
            >
              Register device serial
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary btn-m"
            onClick={() => setInfoSheetTopic(null)}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      style={{
        position: 'fixed',
        left: '50%',
        bottom: 28,
        transform: 'translateX(-50%)',
        background: 'var(--color-bg-inverse)',
        color: 'var(--color-text-inverse)',
        padding: '12px 20px',
        borderRadius: 999,
        boxShadow: 'var(--elevation-3)',
        zIndex: 1200,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: 999,
          background: 'var(--color-bg-brand)',
        }}
      />
      <span className="t-label-m">{toastMessage}</span>
    </div>
  );
}
