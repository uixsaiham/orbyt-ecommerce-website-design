import { asset } from '../assets';
import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  CheckoutFooter,
  CheckoutSideSummary,
  CheckoutStepsBar,
  Header,
} from '../components/SharedUI';

function PaymentInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 8,
        flex: '1 1 0',
        minWidth: 0,
        width: '100%',
      }}
    >
      <span className="t-label-s" style={{ color: 'var(--color-text-secondary)' }}>
        {label}
      </span>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="t-body-m"
        style={{
          width: '100%',
          height: 52,
          padding: '0 16px',
          borderRadius: 14,
          background: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border-default)',
          color: 'var(--color-text-primary)',
        }}
      />
    </label>
  );
}

export function CheckoutPaymentScreen() {
  const {
    navigate,
    region,
    shippingEur,
    totalEur,
    checkoutInfo,
    updateCheckoutInfo,
    placeOrder,
    formatEur,
  } = useStore();

  const payMethod = checkoutInfo.paymentMethod;

  const methodRecap =
    checkoutInfo.deliveryMethod === 'priority'
      ? `Priority · UPS · ${formatEur(shippingEur)} · Next business day`
      : checkoutInfo.deliveryMethod === 'pickup'
      ? `Pickup point · PostNord · ${formatEur(0)} · ${checkoutInfo.city}`
      : 'Express · DHL · Free · Thu 5 Dec';

  return (
    <div className="orbyt-page">
      <Header theme="Light" />
      <CheckoutStepsBar
        step={3}
        backLabel="Back to shipping"
        backTo="/checkout/shipping"
        showSideControls
      />

      <section className="orbyt-container-narrow" style={{ padding: '48px 120px 96px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 48, width: '100%' }}>
          {/* Left Payment Column */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <h1 className="t-h1">How would you like to pay?</h1>

            {/* Recap Card */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: '8px 28px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {[
                { label: 'Contact', value: checkoutInfo.email },
                {
                  label: 'Ship to',
                  value: `${checkoutInfo.street}, ${checkoutInfo.postalCode} ${checkoutInfo.city}, ${region.country}`,
                },
                { label: 'Method', value: methodRecap },
              ].map((row, idx, arr) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '16px 0',
                    borderBottom:
                      idx < arr.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                  }}
                >
                  <span
                    className="t-body-s"
                    style={{ width: 90, flexShrink: 0, color: 'var(--color-text-secondary)' }}
                  >
                    {row.label}
                  </span>
                  <span className="t-body-m" style={{ flex: 1 }}>
                    {row.value}
                  </span>
                  <button
                    type="button"
                    className="t-label-s"
                    style={{ textDecoration: 'underline' }}
                    onClick={() => navigate('/checkout/shipping')}
                  >
                    Change
                  </button>
                </div>
              ))}
            </div>

            {/* Express Checkout */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <h2 className="t-h4">Express checkout</h2>
              <div style={{ display: 'flex', gap: 12, width: '100%' }}>
                {['Apple Pay', 'Google Pay', 'PayPal'].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() =>
                      placeOrder(`${w} · Express checkout in ${region.currencyCode}`)
                    }
                    className="t-label-l"
                    style={{
                      flex: 1,
                      padding: '16px 0',
                      borderRadius: 999,
                      background: 'var(--color-bg-inverse)',
                      color: 'var(--color-text-inverse)',
                      textAlign: 'center',
                    }}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Payment Method */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  className="t-label-s"
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 999,
                    background: 'var(--color-bg-inverse)',
                    color: 'var(--color-text-inverse)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  4
                </span>
                <h2 className="t-h4">Payment method</h2>
              </div>

              {/* Card option */}
              <div
                onClick={() => updateCheckoutInfo({ paymentMethod: 'card' })}
                style={{
                  width: '100%',
                  background:
                    payMethod === 'card' ? 'var(--color-bg-canvas)' : 'var(--color-bg-surface)',
                  border:
                    payMethod === 'card'
                      ? '2px solid var(--color-border-strong)'
                      : '1px solid var(--color-border-default)',
                  borderRadius: 16,
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%' }}>
                  <img
                    src={payMethod === 'card' ? asset('c1f29.svg') : asset('c1d29.svg')}
                    alt=""
                    width={20}
                    height={20}
                  />
                  <img src={asset("5ac1a.svg")} alt="" width={22} height={22} />
                  <span className="t-label-m" style={{ flex: 1 }}>
                    Credit or debit card
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['VISA', 'MC', 'AMEX'].map((b) => (
                      <span
                        key={b}
                        className="t-mono-label"
                        style={{
                          padding: '4px 8px',
                          borderRadius: 6,
                          background: 'var(--color-bg-surface)',
                          border: '1px solid var(--color-border-default)',
                          color: 'var(--color-text-secondary)',
                        }}
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {payMethod === 'card' && (
                  <>
                    <PaymentInput
                      label="Card number"
                      value={checkoutInfo.cardNumber}
                      onChange={(cardNumber) => updateCheckoutInfo({ cardNumber })}
                    />
                    <div style={{ display: 'flex', gap: 16, width: '100%' }}>
                      <PaymentInput
                        label="Expiry"
                        value={checkoutInfo.expiry}
                        onChange={(expiry) => updateCheckoutInfo({ expiry })}
                      />
                      <PaymentInput
                        label="Security code"
                        value={checkoutInfo.cvc}
                        onChange={(cvc) => updateCheckoutInfo({ cvc })}
                      />
                      <PaymentInput
                        label="Name on card"
                        value={checkoutInfo.nameOnCard}
                        onChange={(nameOnCard) => updateCheckoutInfo({ nameOnCard })}
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Klarna, Swish, PayPal */}
              {[
                {
                  id: 'klarna' as const,
                  title: 'Klarna',
                  sub: `Pay in 4 interest-free payments of ${formatEur(totalEur / 4)}`,
                },
                {
                  id: 'swish' as const,
                  title: 'Swish',
                  sub: 'Pay instantly from your Swedish bank app',
                },
                {
                  id: 'paypal' as const,
                  title: 'PayPal',
                  sub: 'You will be redirected to PayPal',
                },
              ].map((opt) => {
                const selected = payMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateCheckoutInfo({ paymentMethod: opt.id })}
                    style={{
                      width: '100%',
                      background: selected ? 'var(--color-bg-canvas)' : 'var(--color-bg-surface)',
                      border: selected
                        ? '2px solid var(--color-border-strong)'
                        : '1px solid var(--color-border-default)',
                      borderRadius: 16,
                      padding: '18px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      textAlign: 'left',
                    }}
                  >
                    <img
                      src={selected ? asset('c1f29.svg') : asset('c1d29.svg')}
                      alt=""
                      width={20}
                      height={20}
                    />
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <span className="t-label-m">{opt.title}</span>
                      <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                        {opt.sub}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Billing checkbox */}
              <button
                type="button"
                onClick={() =>
                  updateCheckoutInfo({ billingSame: !checkoutInfo.billingSame })
                }
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    background: checkoutInfo.billingSame
                      ? 'var(--color-bg-inverse)'
                      : 'var(--color-bg-surface)',
                    border: checkoutInfo.billingSame
                      ? 'none'
                      : '1.5px solid var(--color-border-default)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {checkoutInfo.billingSame && (
                    <img src={asset("0da47.svg")} alt="" width={14} height={14} />
                  )}
                </span>
                <span className="t-body-m">Billing address same as shipping</span>
              </button>

              {!checkoutInfo.billingSame && (
                <PaymentInput
                  label="Billing street & postal code"
                  value={checkoutInfo.billingStreet}
                  placeholder="Enter billing address…"
                  onChange={(billingStreet) => updateCheckoutInfo({ billingStreet })}
                />
              )}
            </div>

            {/* Charge Notice */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-subtle)',
                borderRadius: 16,
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <img src={asset("daa8a.svg")} alt="" width={18} height={18} />
              <p className="t-body-s">
                You&apos;ll be charged {formatEur(totalEur)} in {region.currencyCode}. Your
                bank&apos;s exchange rate may apply to non-{region.currencyCode} cards.
              </p>
            </div>

            {/* Pay Button */}
            <button
              type="button"
              className="btn btn-brand btn-l"
              style={{ width: '100%' }}
              onClick={() => placeOrder()}
            >
              <span>Pay {formatEur(totalEur)}</span>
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
              <img src={asset("ddd6a.svg")} alt="" width={14} height={14} />
              <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                Encrypted payment · 3-D Secure · PCI DSS compliant
              </span>
            </div>
          </div>

          <CheckoutSideSummary />
        </div>
      </section>

      <CheckoutFooter />
    </div>
  );
}
