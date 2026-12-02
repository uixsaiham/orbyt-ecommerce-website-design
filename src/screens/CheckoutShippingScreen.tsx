import { asset } from '../assets';
import React from 'react';
import { useStore } from '../context/StoreContext';
import {
  CheckoutFooter,
  CheckoutSideSummary,
  CheckoutStepsBar,
  Header,
} from '../components/SharedUI';

function CheckoutField({
  label,
  value,
  onChange,
  onClick,
  readOnly,
}: {
  label: string;
  value: string;
  onChange?: (val: string) => void;
  onClick?: () => void;
  readOnly?: boolean;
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
        readOnly={readOnly}
        onClick={onClick}
        onChange={(e) => onChange?.(e.target.value)}
        className="t-body-m"
        style={{
          width: '100%',
          height: 52,
          padding: '0 16px',
          borderRadius: 14,
          background: 'var(--color-bg-surface)',
          border: '1px solid var(--color-border-default)',
          color: 'var(--color-text-primary)',
          cursor: onClick ? 'pointer' : 'text',
        }}
      />
    </label>
  );
}

export function CheckoutShippingScreen() {
  const {
    navigate,
    region,
    setRegionOpen,
    setShippingEur,
    checkoutInfo,
    updateCheckoutInfo,
    formatEur,
    showToast,
  } = useStore();

  const selectMethod = (m: 'express' | 'priority' | 'pickup', cost: number) => {
    updateCheckoutInfo({ deliveryMethod: m });
    setShippingEur(cost);
  };

  const handleContinue = () => {
    if (!checkoutInfo.email.trim() || !checkoutInfo.street.trim() || !checkoutInfo.city.trim()) {
      showToast('Please fill in your email, street address, and city');
      return;
    }
    navigate('/checkout/payment');
  };

  return (
    <div className="orbyt-page">
      <Header theme="Light" />
      <CheckoutStepsBar step={2} backLabel="Back to bag" backTo="/bag" showSideControls />

      <section className="orbyt-container-narrow" style={{ padding: '48px 120px 96px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 48, width: '100%' }}>
          {/* Left Form */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <h1 className="t-h1">Where should we send it?</h1>

            {/* 1 Contact */}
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
                  1
                </span>
                <h2 className="t-h4">Contact</h2>
              </div>

              <CheckoutField
                label="Email"
                value={checkoutInfo.email}
                onChange={(email) => updateCheckoutInfo({ email })}
              />

              <button
                type="button"
                onClick={() =>
                  updateCheckoutInfo({ marketingOptIn: !checkoutInfo.marketingOptIn })
                }
                style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    background: checkoutInfo.marketingOptIn
                      ? 'var(--color-bg-inverse)'
                      : 'var(--color-bg-surface)',
                    border: checkoutInfo.marketingOptIn
                      ? 'none'
                      : '1.5px solid var(--color-border-default)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {checkoutInfo.marketingOptIn && (
                    <img src={asset("0da47.svg")} alt="" width={14} height={14} />
                  )}
                </span>
                <span className="t-body-s">Email me about new drops and restocks</span>
              </button>
            </div>

            {/* 2 Shipping address */}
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
                  2
                </span>
                <h2 className="t-h4">Shipping address</h2>
              </div>

              <CheckoutField
                label="Country / region"
                value={`${region.flag}  ${region.country}  ▾`}
                readOnly
                onClick={() => setRegionOpen(true)}
              />

              <div style={{ display: 'flex', gap: 16, width: '100%' }}>
                <CheckoutField
                  label="First name"
                  value={checkoutInfo.firstName}
                  onChange={(firstName) => updateCheckoutInfo({ firstName })}
                />
                <CheckoutField
                  label="Last name"
                  value={checkoutInfo.lastName}
                  onChange={(lastName) => updateCheckoutInfo({ lastName })}
                />
              </div>

              <CheckoutField
                label="Street address"
                value={checkoutInfo.street}
                onChange={(street) => updateCheckoutInfo({ street })}
              />

              <div style={{ display: 'flex', gap: 16, width: '100%' }}>
                <CheckoutField
                  label="Postal code"
                  value={checkoutInfo.postalCode}
                  onChange={(postalCode) => updateCheckoutInfo({ postalCode })}
                />
                <CheckoutField
                  label="City"
                  value={checkoutInfo.city}
                  onChange={(city) => updateCheckoutInfo({ city })}
                />
              </div>

              <CheckoutField
                label="Phone, for the courier"
                value={checkoutInfo.phone}
                onChange={(phone) => updateCheckoutInfo({ phone })}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <img src={asset("49cb3.svg")} alt="" width={14} height={14} />
                <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                  Address fields adapt to each country&apos;s postal format.
                </span>
              </div>
            </div>

            {/* 3 Delivery method */}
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
                  3
                </span>
                <h2 className="t-h4">Delivery method</h2>
              </div>

              {[
                {
                  id: 'express' as const,
                  icon: asset('0c877.svg'),
                  title: 'Express · DHL',
                  sub: 'Thu 5 Dec to Mon 9 Dec · tracked',
                  priceLabel: 'Free',
                  priceGreen: true,
                  cost: 0,
                },
                {
                  id: 'priority' as const,
                  icon: asset('9c455.svg'),
                  title: 'Priority · UPS',
                  sub: 'Next business day if ordered by 15:00',
                  priceLabel: formatEur(19),
                  priceGreen: false,
                  cost: 19,
                },
                {
                  id: 'pickup' as const,
                  icon: asset('7305d.svg'),
                  title: 'Pickup point · PostNord',
                  sub: `Collect from 1,600 points in ${region.country}`,
                  priceLabel: formatEur(0),
                  priceGreen: false,
                  cost: 0,
                },
              ].map((opt) => {
                const selected = checkoutInfo.deliveryMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => selectMethod(opt.id, opt.cost)}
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
                    <img src={opt.icon} alt="" width={22} height={22} />
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <span className="t-label-m">{opt.title}</span>
                      <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                        {opt.sub}
                      </span>
                    </div>
                    <span
                      className="t-label-m"
                      style={{
                        color: opt.priceGreen
                          ? 'var(--color-text-success)'
                          : 'var(--color-text-primary)',
                      }}
                    >
                      {opt.priceLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Actions */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: 8,
                width: '100%',
              }}
            >
              <button
                type="button"
                className="t-label-m header-link"
                onClick={() => navigate('/bag')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <img src={asset("7d069.svg")} alt="" width={16} height={16} />
                <span>Back to bag</span>
              </button>

              <button
                type="button"
                className="btn btn-primary btn-l"
                onClick={handleContinue}
              >
                <span>Continue to payment</span>
                <img src={asset("21ff4.svg")} alt="" width={20} height={20} />
              </button>
            </div>
          </div>

          <CheckoutSideSummary />
        </div>
      </section>

      <CheckoutFooter />
    </div>
  );
}
