import { asset } from '../assets';
import React, { useEffect, useState } from 'react';
import { REGIONS, useStore } from '../context/StoreContext';
import { QuantityStepper } from './SharedUI';

export function RegionModalOverlay() {
  const {
    isRegionOpen,
    setRegionOpen,
    region,
    setRegion,
    language,
    setLanguage,
  } = useStore();
  const [search, setSearch] = useState('');
  const [draftRegion, setDraftRegion] = useState(region);

  useEffect(() => {
    setDraftRegion(region);
  }, [region, isRegionOpen]);

  if (!isRegionOpen) return null;

  const filtered = REGIONS.filter(
    (r) =>
      r.country.toLowerCase().includes(search.toLowerCase()) ||
      r.currencyCode.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="overlay-scrim" onClick={() => setRegionOpen(false)}>
      <div
        className="region-modal"
        data-node-id="20:2022"
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              SHIPPING &amp; CURRENCY
            </p>
            <h2 className="t-h3">Where are you shopping from?</h2>
          </div>
          <button
            type="button"
            onClick={() => setRegionOpen(false)}
            aria-label="Close region modal"
            style={{
              width: 40,
              height: 40,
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

        <div className="search-bar" style={{ width: '100%' }}>
          <img src={asset("d979b.svg")} alt="" width={18} height={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search 60+ countries"
          />
          <span className="search-shortcut t-mono-spec">⌘ K</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: '100%' }}>
          {filtered.map((r) => {
            const selected = draftRegion.code === r.code;
            return (
              <button
                key={r.code}
                type="button"
                onClick={() => setDraftRegion(r)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 16px',
                  borderRadius: 16,
                  background: selected ? 'var(--color-bg-canvas)' : 'transparent',
                  border: selected
                    ? '1.5px solid var(--color-border-strong)'
                    : '1.5px solid transparent',
                  textAlign: 'left',
                }}
              >
                <span className="t-h4">{r.flag}</span>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <p className="t-label-m">{r.country}</p>
                  <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    {r.delivery}
                  </p>
                </div>
                <span
                  className="t-mono-label"
                  style={{
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: selected ? 'var(--color-bg-inverse)' : 'var(--color-bg-subtle)',
                    color: selected ? 'var(--color-text-inverse)' : 'var(--color-text-secondary)',
                  }}
                >
                  {r.currencyBadge}
                </span>
                {selected && (
                  <img src={asset("01fed.svg")} alt="" width={18} height={18} />
                )}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span className="t-label-m">Language</span>
          {['English', 'Svenska', 'Deutsch', 'Français'].map((lang) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguage(lang)}
                className="t-label-s"
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  background: active ? 'var(--color-bg-inverse)' : 'var(--color-bg-surface)',
                  color: active ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
                  border: active ? '1px solid var(--color-bg-inverse)' : '1px solid var(--color-border-default)',
                }}
              >
                {lang}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="btn btn-primary btn-l"
          style={{ width: '100%' }}
          onClick={() => {
            setRegion(draftRegion);
            setRegionOpen(false);
          }}
        >
          Shop in {draftRegion.country} · {draftRegion.currencyCode}
        </button>
      </div>
    </div>
  );
}

export function MiniBagDrawerOverlay() {
  const {
    isMiniBagOpen,
    setMiniBagOpen,
    cart,
    cartCount,
    subtotalEur,
    updateQty,
    removeItem,
    addToCart,
    lastAddedBanner,
    formatEur,
    navigate,
  } = useStore();

  if (!isMiniBagOpen) return null;

  return (
    <div className="overlay-scrim drawer-mode" onClick={() => setMiniBagOpen(false)}>
      <div
        className="bag-drawer"
        data-node-id="20:2295"
        onClick={(e) => e.stopPropagation()}
      >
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
            <h2 className="t-h3">Your bag</h2>
            <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMiniBagOpen(false)}
            aria-label="Close mini bag"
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
            background: 'var(--color-bg-success-soft)',
            padding: '14px 28px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <img src={asset("22ded.svg")} alt="" width={16} height={16} />
          <span className="t-label-s" style={{ color: 'var(--color-text-success)' }}>
            {lastAddedBanner}
          </span>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div style={{ padding: '0 28px', display: 'flex', flexDirection: 'column' }}>
            {cart.length === 0 ? (
              <div style={{ padding: '36px 0', textAlign: 'center' }}>
                <p className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Your bag is currently empty.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    padding: '20px 0',
                    borderBottom: '1px solid var(--color-border-subtle)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 16,
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    onClick={() => navigate(`/product/${item.productSlug || 'halo-one'}`)}
                    style={{
                      width: 88,
                      height: 88,
                      borderRadius: 16,
                      objectFit: 'cover',
                      background: 'var(--color-bg-subtle)',
                      flexShrink: 0,
                      cursor: 'pointer',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <p
                        className="t-label-m"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(`/product/${item.productSlug || 'halo-one'}`)}
                      >
                        {item.name}
                      </p>
                      <p className="t-label-m">{formatEur(item.unitPriceEur * item.qty)}</p>
                    </div>
                    <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                      {item.variantCompact}
                    </p>
                    <div style={{ marginTop: 2, display: 'flex', alignItems: 'center', gap: 12 }}>
                      <QuantityStepper
                        qty={item.qty}
                        onDecrement={() => updateQty(item.id, -1)}
                        onIncrement={() => updateQty(item.id, 1)}
                      />
                      <button
                        type="button"
                        className="t-label-s header-link"
                        style={{ color: 'var(--color-text-secondary)' }}
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p className="t-mono-label" style={{ color: 'var(--color-text-secondary)' }}>
              ADD BEFORE YOU GO
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                {
                  id: 'halo-travel-kit',
                  slug: 'halo-travel-kit',
                  name: 'Travel Kit',
                  price: 49,
                  image: asset('f270d.png'),
                },
                {
                  id: 'cushion-set',
                  slug: 'cushion-set',
                  name: 'Cushion Set',
                  price: 29,
                  image: asset('eb0d5.png'),
                },
              ].map((upsell) => (
                <div
                  key={upsell.id}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    border: '1px solid var(--color-border-default)',
                    borderRadius: 16,
                    padding: 10,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <img
                    src={upsell.image}
                    alt={upsell.name}
                    onClick={() => navigate(`/product/${upsell.slug}`)}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      objectFit: 'cover',
                      background: 'var(--color-bg-subtle)',
                      flexShrink: 0,
                      cursor: 'pointer',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <p className="t-label-s">{upsell.name}</p>
                    <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                      {formatEur(upsell.price, false)}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Add ${upsell.name}`}
                    onClick={() =>
                      addToCart(
                        {
                          id: upsell.id,
                          productSlug: upsell.slug,
                          name: upsell.name,
                          variantBag: 'Graphite · Accessory',
                          variantCompact: 'Accessory',
                          unitPriceEur: upsell.price,
                          image: upsell.image,
                        },
                        1,
                        true
                      )
                    }
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 999,
                      background: 'var(--color-bg-inverse)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <img src={asset("af756.svg")} alt="" width={14} height={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            background: 'var(--color-bg-canvas)',
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <p className="t-label-l">Subtotal</p>
              <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                Duties included · shipping free
              </p>
            </div>
            <p className="t-price-l">{formatEur(subtotalEur)}</p>
          </div>

          <button
            type="button"
            className="btn btn-brand btn-l"
            style={{ width: '100%' }}
            disabled={cart.length === 0}
            onClick={() => navigate('/checkout/shipping')}
          >
            <span>Checkout</span>
            <img src={asset("9266c.svg")} alt="" width={20} height={20} />
          </button>

          <button
            type="button"
            className="btn btn-outline btn-l"
            style={{ width: '100%' }}
            onClick={() => navigate('/bag')}
          >
            View bag
          </button>
        </div>
      </div>
    </div>
  );
}
