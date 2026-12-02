import { asset } from '../assets';
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  CheckoutStepsBar,
  Footer,
  Header,
  ProductCard,
  ProductCardData,
  QuantityStepper,
} from '../components/SharedUI';

const RECOMMENDATIONS: ProductCardData[] = [
  {
    id: 'halo-travel-kit',
    productSlug: 'halo-travel-kit',
    name: 'Halo Travel Kit',
    spec: 'CASE · CABLE · ADAPTER',
    unitPriceEur: 49,
    image: asset('f270d.png'),
  },
  {
    id: 'cushion-set',
    productSlug: 'cushion-set',
    name: 'Cushion Set',
    spec: 'MEMORY FOAM · 2 PAIRS',
    unitPriceEur: 29,
    image: asset('eb0d5.png'),
  },
  {
    id: 'orbit-watch-2',
    productSlug: 'orbit-watch-2',
    name: 'Orbit Watch 2',
    spec: 'GPS · AMOLED · 7 DAYS',
    unitPriceEur: 279,
    image: asset('5bb79.png'),
    badgeText: 'NEW',
    badgeTone: 'Brand',
  },
  {
    id: 'echo-cylinder',
    productSlug: 'echo-cylinder',
    name: 'Echo Cylinder',
    spec: '360° · 24H · IP67',
    unitPriceEur: 189,
    wasPriceEur: 209,
    image: asset('4528c.png'),
    badgeText: '-10%',
    badgeTone: 'Sale',
  },
];

export function BagScreen() {
  const {
    navigate,
    region,
    cart,
    savedItems,
    cartCount,
    subtotalEur,
    discountEur,
    tradeInCreditEur,
    setTradeInOpen,
    totalEur,
    promoCode,
    applyPromoCode,
    clearPromoCode,
    updateQty,
    removeItem,
    saveCartItemForLater,
    moveSavedToCart,
    removeSavedItem,
    checkoutInfo,
    updateCheckoutInfo,
    placeOrder,
    formatEur,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res.message);
    if (res.ok) {
      setPromoInput('');
    }
  };

  return (
    <div className="orbyt-page">
      <Header theme="Light" />
      <CheckoutStepsBar step={1} showSideControls={false} />

      {/* Page Title */}
      <div className="orbyt-container" style={{ padding: '40px 48px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
          <h1 className="t-display-l">Your bag</h1>
          <span className="t-body-l" style={{ color: 'var(--color-text-secondary)' }}>
            {cartCount} {cartCount === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      {/* Bag Body */}
      <section className="orbyt-container" style={{ padding: '0 48px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 56, width: '100%' }}>
          {/* Left Column */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {/* Free shipping meter */}
            <div
              style={{
                background: 'var(--color-bg-success-soft)',
                borderRadius: 20,
                padding: '20px 24px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                width: '100%',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <img src={asset("ef68f.svg")} alt="" width={20} height={20} />
                <span className="t-label-m" style={{ color: 'var(--color-text-success)' }}>
                  {subtotalEur >= 99
                    ? `You've unlocked free express shipping to ${region.country}`
                    : `Add ${formatEur(99 - subtotalEur)} more for free express shipping to ${region.country}`}
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: 6,
                  borderRadius: 3,
                  background: 'var(--color-bg-surface)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: 6,
                    width: `${Math.min(100, (subtotalEur / 99) * 100)}%`,
                    background: 'var(--color-text-success)',
                  }}
                />
              </div>
            </div>

            {/* Cart Line Items */}
            <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              {cart.length === 0 ? (
                <div
                  style={{
                    padding: '48px 24px',
                    borderRadius: 20,
                    background: 'var(--color-bg-surface)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <p className="t-h4">Your bag is empty</p>
                  <button
                    type="button"
                    className="btn btn-primary btn-m"
                    onClick={() => navigate('/category/audio')}
                  >
                    Explore Audio
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 20,
                      padding: '20px 0',
                      borderBottom: '1px solid var(--color-border-default)',
                      width: '100%',
                    }}
                  >
                    <div
                      onClick={() => navigate(`/product/${item.productSlug || 'halo-one'}`)}
                      style={{
                        width: 112,
                        height: 112,
                        borderRadius: 14,
                        overflow: 'hidden',
                        flexShrink: 0,
                        background: 'var(--color-bg-subtle)',
                        cursor: 'pointer',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>

                    <div
                      style={{
                        flex: '1 1 0',
                        minWidth: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: 6,
                      }}
                    >
                      <p
                        className="t-label-l"
                        style={{ cursor: 'pointer' }}
                        onClick={() => navigate(`/product/${item.productSlug || 'halo-one'}`)}
                      >
                        {item.name}
                      </p>
                      <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                        {item.variantBag}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <img src={asset("05f01.svg")} alt="" width={14} height={14} />
                        <span className="t-body-s" style={{ color: 'var(--color-text-success)' }}>
                          In stock · ships in 24h
                        </span>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 16,
                          paddingTop: 8,
                        }}
                      >
                        <QuantityStepper
                          qty={item.qty}
                          onDecrement={() => updateQty(item.id, -1)}
                          onIncrement={() => updateQty(item.id, 1)}
                        />
                        <button
                          type="button"
                          className="t-label-s header-link"
                          style={{ color: 'var(--color-text-secondary)' }}
                          onClick={() => saveCartItemForLater(item.id)}
                        >
                          Save for later
                        </button>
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

                    <span className="t-price-m">{formatEur(item.unitPriceEur * item.qty)}</span>
                  </div>
                ))
              )}
            </div>

            {/* Gift Checkbox Card */}
            <div
              style={{
                width: '100%',
                border: '1px solid var(--color-border-default)',
                borderRadius: 18,
                padding: '18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <button
                type="button"
                onClick={() => updateCheckoutInfo({ isGift: !checkoutInfo.isGift })}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  textAlign: 'left',
                  width: '100%',
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    background: checkoutInfo.isGift
                      ? 'var(--color-bg-inverse)'
                      : 'var(--color-bg-surface)',
                    border: checkoutInfo.isGift
                      ? 'none'
                      : '1.5px solid var(--color-border-default)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {checkoutInfo.isGift && (
                    <img src={asset("0da47.svg")} alt="" width={14} height={14} />
                  )}
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-label-m">This is a gift</span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    Hide prices and add a note, free
                  </span>
                </div>
              </button>

              {checkoutInfo.isGift && (
                <input
                  type="text"
                  value={checkoutInfo.giftMessage}
                  onChange={(e) => updateCheckoutInfo({ giftMessage: e.target.value })}
                  placeholder="Write a personal gift note (printed on cotton card)…"
                  className="t-body-s"
                  style={{
                    width: '100%',
                    height: 44,
                    padding: '0 14px',
                    borderRadius: 12,
                    background: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border-default)',
                  }}
                />
              )}
            </div>

            {/* Saved For Later Section */}
            {savedItems.length > 0 && (
              <div
                style={{
                  background: 'var(--color-bg-surface)',
                  borderRadius: 20,
                  padding: 24,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14,
                }}
              >
                <h3 className="t-h4">Saved for later ({savedItems.length})</h3>
                {savedItems.map((saved) => (
                  <div
                    key={saved.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      paddingTop: 12,
                      borderTop: '1px solid var(--color-border-subtle)',
                    }}
                  >
                    <img
                      src={saved.image}
                      alt={saved.name}
                      style={{ width: 64, height: 64, borderRadius: 12, objectFit: 'cover' }}
                    />
                    <div style={{ flex: 1 }}>
                      <p className="t-label-m">{saved.name}</p>
                      <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                        {saved.variantBag}
                      </p>
                    </div>
                    <span className="t-price-m">{formatEur(saved.unitPriceEur)}</span>
                    <button
                      type="button"
                      className="btn btn-outline btn-m"
                      onClick={() => moveSavedToCart(saved.id)}
                    >
                      Move to bag
                    </button>
                    <button
                      type="button"
                      className="t-label-s"
                      style={{ color: 'var(--color-text-secondary)' }}
                      onClick={() => removeSavedItem(saved.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Order Summary Column */}
          <div
            className="sticky-below-stepper"
            style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 420, flexShrink: 0 }}
          >
            <div
              style={{
                background: 'var(--color-bg-surface)',
                borderRadius: 28,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                width: '100%',
              }}
            >
              <h2 className="t-h4">Order summary</h2>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                </span>
                <span className="t-label-m">{formatEur(subtotalEur)}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Express shipping · 2 to 4 days
                </span>
                <span className="t-label-m" style={{ color: 'var(--color-text-success)' }}>
                  Free
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Duties and VAT
                </span>
                <span className="t-label-m">Included</span>
              </div>

              {discountEur > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="t-body-m"
                    style={{
                      color: 'var(--color-text-secondary)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span>Promo {promoCode}</span>
                    <button
                      type="button"
                      onClick={clearPromoCode}
                      className="t-label-s"
                      style={{ textDecoration: 'underline' }}
                    >
                      Remove
                    </button>
                  </span>
                  <span className="t-label-m" style={{ color: 'var(--color-text-brand)' }}>
                    − {formatEur(discountEur)}
                  </span>
                </div>
              )}

              {tradeInCreditEur > 0 ? (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="t-body-m"
                    onClick={() => setTradeInOpen(true)}
                    style={{ color: 'var(--color-text-secondary)', textDecoration: 'underline' }}
                  >
                    Trade-in credit
                  </button>
                  <span className="t-label-m" style={{ color: 'var(--color-text-brand)' }}>
                    − {formatEur(tradeInCreditEur)}
                  </span>
                </div>
              ) : null}

              {/* Promo Input */}
              <form
                onSubmit={handleApplyPromo}
                style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%' }}
              >
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo or gift code"
                  className="t-body-s"
                  style={{
                    flex: 1,
                    minWidth: 0,
                    height: 44,
                    padding: '0 16px',
                    borderRadius: 999,
                    border: '1px solid var(--color-border-default)',
                    color: 'var(--color-text-primary)',
                  }}
                />
                <button type="submit" className="btn btn-outline btn-m">
                  Apply
                </button>
              </form>

              {promoFeedback && (
                <p className="t-label-s" style={{ color: 'var(--color-text-secondary)' }}>
                  {promoFeedback}
                </p>
              )}

              <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

              {/* Total */}
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-label-l">Total</span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    {region.currencyCode}, all duties included
                  </span>
                </div>
                <span className="t-price-l">{formatEur(totalEur)}</span>
              </div>

              <button
                type="button"
                className="btn btn-brand btn-l"
                style={{ width: '100%' }}
                disabled={cart.length === 0}
                onClick={() => navigate('/checkout/shipping')}
              >
                <span>Checkout securely</span>
                <img src={asset("9266c.svg")} alt="" width={20} height={20} />
              </button>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  width: '100%',
                }}
              >
                <img src={asset("3b0d2.svg")} alt="" width={14} height={14} />
                <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                  Free 30-day returns, worldwide
                </span>
              </div>
            </div>

            {/* Express Wallets */}
            <div style={{ display: 'flex', gap: 8, width: '100%' }}>
              {['Apple Pay', 'PayPal', 'Klarna'].map((wallet) => (
                <button
                  key={wallet}
                  type="button"
                  disabled={cart.length === 0}
                  onClick={() => placeOrder(`${wallet} · Express checkout in ${region.currencyCode}`)}
                  className="t-label-m"
                  style={{
                    flex: 1,
                    padding: '14px 0',
                    borderRadius: 999,
                    background: 'var(--color-bg-inverse)',
                    color: 'var(--color-text-inverse)',
                    textAlign: 'center',
                  }}
                >
                  {wallet}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="orbyt-container" style={{ padding: '112px 48px 120px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              COMPLETE THE SETUP
            </span>
            <h2 className="t-h1">Pairs well with</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 24,
              width: '100%',
            }}
          >
            {RECOMMENDATIONS.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
