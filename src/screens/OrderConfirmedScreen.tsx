import { asset } from '../assets';
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Footer, Header } from '../components/SharedUI';

export function OrderConfirmedScreen() {
  const { navigate, activeOrder, formatEur, showToast } = useStore();
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [password, setPassword] = useState('');
  const [accountSaved, setAccountSaved] = useState(false);

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    setAccountSaved(true);
    setShowPasswordForm(false);
    showToast(`ORBYT ID created for ${activeOrder.customer.email}`);
  };

  return (
    <div className="orbyt-page">
      <Header theme="Light" />

      {/* Confirm Hero */}
      <section
        className="orbyt-container"
        style={{
          padding: '88px 48px 56px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 999,
            background: 'var(--color-bg-brand)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img src={asset("1011e.svg")} alt="Confirmed" width={40} height={40} />
        </div>

        <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
          ORDER {activeOrder.orderNumber}
        </span>

        <h1 className="t-display-l" style={{ textAlign: 'center' }}>
          <span style={{ display: 'block' }}>Thanks, {activeOrder.customer.firstName}.</span>
          <span style={{ display: 'block' }}>It&apos;s being packed.</span>
        </h1>

        <p
          className="t-body-l"
          style={{
            color: 'var(--color-text-secondary)',
            textAlign: 'center',
            width: 560,
          }}
        >
          We&apos;ve sent a confirmation to {activeOrder.customer.email}. Expected delivery Thu 5
          Dec to Mon 9 Dec, duties already paid.
        </p>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <button
            type="button"
            className="btn btn-primary btn-l"
            onClick={() => navigate('/track-order')}
          >
            <span>Track your order</span>
            <img src={asset("02221.svg")} alt="" width={20} height={20} />
          </button>
          <button
            type="button"
            className="btn btn-outline btn-l"
            onClick={() => navigate('/')}
          >
            <span>Continue shopping</span>
          </button>
        </div>
      </section>

      {/* Mini Timeline */}
      <section className="orbyt-container-narrow" style={{ padding: '0 200px 56px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <img src={asset("22ed3.svg")} alt="" width={16} height={16} />
            <span className="t-label-m">Confirmed</span>
            <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
              Today
            </span>
          </div>

          <div style={{ flex: 1, paddingTop: 7 }}>
            <div style={{ width: '100%', height: 2, background: 'var(--color-bg-brand)' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <img src={asset("edb72.svg")} alt="" width={16} height={16} />
            <span className="t-label-m">Packed</span>
            <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
              Tue 3 Dec
            </span>
          </div>

          <div style={{ flex: 1, paddingTop: 7 }}>
            <div style={{ width: '100%', height: 2, background: 'var(--color-bg-subtle)' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <img src={asset("8a79c.svg")} alt="" width={16} height={16} />
            <span className="t-label-m" style={{ color: 'var(--color-text-tertiary)' }}>
              Shipped
            </span>
            <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
              Wed 4 Dec
            </span>
          </div>

          <div style={{ flex: 1, paddingTop: 7 }}>
            <div style={{ width: '100%', height: 2, background: 'var(--color-bg-subtle)' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <img src={asset("8a79c.svg")} alt="" width={16} height={16} />
            <span className="t-label-m" style={{ color: 'var(--color-text-tertiary)' }}>
              Delivered
            </span>
            <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
              Thu 5 Dec
            </span>
          </div>
        </div>
      </section>

      {/* Order Details */}
      <section className="orbyt-container-narrow" style={{ padding: '0 200px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, width: '100%' }}>
          {/* Items Card */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              background: 'var(--color-bg-surface)',
              borderRadius: 24,
              padding: 32,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <h2 className="t-h4">Items</h2>

            {activeOrder.items.map((item) => (
              <div
                key={item.id}
                style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%' }}
              >
                <div
                  onClick={() => navigate(`/product/${item.productSlug || 'halo-one'}`)}
                  style={{
                    width: 72,
                    height: 72,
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
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <span className="t-label-m">
                    {item.qty > 1 ? `${item.qty} × ` : ''}
                    {item.name}
                  </span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    {item.variantBag}
                  </span>
                </div>
                <span className="t-label-m">{formatEur(item.unitPriceEur * item.qty)}</span>
              </div>
            ))}

            {activeOrder.isGift && (
              <div
                style={{
                  padding: '10px 14px',
                  borderRadius: 12,
                  background: 'var(--color-bg-canvas)',
                }}
                className="t-body-s"
              >
                Gift order{activeOrder.giftMessage ? `: “${activeOrder.giftMessage}”` : ' (prices hidden on slip)'}
              </div>
            )}

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                Subtotal
              </span>
              <span className="t-label-m">{formatEur(activeOrder.subtotalEur)}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                Shipping
              </span>
              <span
                className="t-label-m"
                style={{
                  color:
                    activeOrder.shippingEur > 0
                      ? 'var(--color-text-primary)'
                      : 'var(--color-text-success)',
                }}
              >
                {activeOrder.shippingEur > 0 ? formatEur(activeOrder.shippingEur) : 'Free'}
              </span>
            </div>

            {activeOrder.discountEur > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Discount
                </span>
                <span className="t-label-m" style={{ color: 'var(--color-text-brand)' }}>
                  − {formatEur(activeOrder.discountEur)}
                </span>
              </div>
            )}

            {activeOrder.tradeInEur > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Trade-in credit
                </span>
                <span className="t-label-m" style={{ color: 'var(--color-text-brand)' }}>
                  − {formatEur(activeOrder.tradeInEur)}
                </span>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span className="t-label-l">Paid</span>
              <span className="t-price-l">{formatEur(activeOrder.totalEur)}</span>
            </div>
          </div>

          {/* Right Delivery + Payment Stack */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <div
              style={{
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                width: '100%',
              }}
            >
              <h2 className="t-h4">Delivery</h2>
              <div className="t-body-m">
                <p>
                  {activeOrder.customer.firstName} {activeOrder.customer.lastName}
                </p>
                <p>{activeOrder.customer.street}</p>
                <p>
                  {activeOrder.customer.postalCode} {activeOrder.customer.city},{' '}
                  {activeOrder.customer.country}
                </p>
                <p>{activeOrder.customer.phone}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Method
                </span>
                <span className="t-label-m">{activeOrder.deliveryMethodLabel}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Duties
                </span>
                <span className="t-label-m">Paid by ORBYT (DDP)</span>
              </div>
            </div>

            <div
              style={{
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                width: '100%',
              }}
            >
              <h2 className="t-h4">Payment</h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src={asset("5ac1a.svg")} alt="" width={22} height={22} />
                <span className="t-body-m">{activeOrder.paymentSummary}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Account Banner */}
      <section className="orbyt-container-narrow" style={{ padding: '0 200px 120px' }}>
        <div
          style={{
            width: '100%',
            background: 'var(--color-bg-inverse)',
            borderRadius: 24,
            padding: '32px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <h3 className="t-h3" style={{ color: 'var(--color-text-inverse)' }}>
                {accountSaved
                  ? 'Your ORBYT ID is active'
                  : 'Save your details for next time'}
              </h3>
              <p className="t-body-m" style={{ color: 'var(--color-text-tertiary)' }}>
                {accountSaved
                  ? `Signed in as ${activeOrder.customer.email} · warranty & order history synced.`
                  : 'Create a password to track orders, register warranty and check out in one tap.'}
              </p>
            </div>
            {!accountSaved && (
              <button
                type="button"
                className="btn btn-brand btn-l"
                onClick={() => setShowPasswordForm((v) => !v)}
              >
                Create account
              </button>
            )}
          </div>

          {showPasswordForm && !accountSaved && (
            <form
              onSubmit={handleSaveAccount}
              style={{ display: 'flex', gap: 10, maxWidth: 480 }}
            >
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose a password (min 6 characters)"
                className="t-body-s"
                style={{
                  flex: 1,
                  height: 48,
                  padding: '0 18px',
                  borderRadius: 999,
                  background: 'var(--color-bg-inverse-raised)',
                  color: '#fff',
                }}
              />
              <button type="submit" className="btn btn-brand btn-m">
                Save ORBYT ID
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
