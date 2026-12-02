import { asset } from '../assets';
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Badge, Footer, Header } from '../components/SharedUI';

const ACTIVITY_LOG = [
  {
    time: 'Wed 4 Dec · 09:42',
    active: true,
    title: 'Arrived at DHL hub',
    sub: 'Malmö, Sweden',
  },
  {
    time: 'Wed 4 Dec · 02:10',
    active: false,
    title: 'Cleared customs, duties prepaid',
    sub: 'Duties handled by ORBYT (DDP)',
  },
  {
    time: 'Tue 3 Dec · 18:05',
    active: false,
    title: 'Departed ORBYT EU hub',
    sub: 'Rotterdam, Netherlands',
  },
  {
    time: 'Tue 3 Dec · 11:30',
    active: false,
    title: 'Packed and labelled',
    sub: 'Rotterdam, Netherlands',
  },
  {
    time: 'Mon 2 Dec · 21:14',
    active: false,
    title: 'Order confirmed',
    sub: 'Online',
  },
];

export function OrderTrackingScreen() {
  const {
    activeOrder,
    updateActiveOrder,
    navigate,
    setSupportChatOpen,
    formatEur,
    showToast,
  } = useStore();

  const [showChangeDelivery, setShowChangeDelivery] = useState(false);
  const [showSmsForm, setShowSmsForm] = useState(false);
  const [smsPhone, setSmsPhone] = useState(activeOrder.customer.phone);

  const handleSaveSms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!smsPhone.trim()) return;
    updateActiveOrder({ smsUpdatesPhone: smsPhone.trim() });
    setShowSmsForm(false);
    showToast(`SMS tracking alerts active for ${smsPhone.trim()}`);
  };

  const selectInstruction = (instruction: string) => {
    updateActiveOrder({ deliveryInstruction: instruction });
    setShowChangeDelivery(false);
    showToast(`Delivery preference updated: ${instruction}`);
  };

  return (
    <div className="orbyt-page">
      <Header theme="Light" />

      {/* Title Row */}
      <section className="orbyt-container" style={{ padding: '56px 48px 32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
              <span className="t-mono-label" style={{ color: 'var(--color-text-secondary)' }}>
                ORDER {activeOrder.orderNumber} · {activeOrder.trackingCode}
              </span>
              <h1 className="t-display-l">Arriving tomorrow</h1>
              <Badge text="IN TRANSIT · ON TIME" tone="Success" />
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <button
                type="button"
                className="btn btn-outline btn-m"
                onClick={() => {
                  setShowChangeDelivery((v) => !v);
                  setShowSmsForm(false);
                }}
              >
                Change delivery
              </button>
              <button
                type="button"
                className="btn btn-primary btn-m"
                onClick={() => {
                  setShowSmsForm((v) => !v);
                  setShowChangeDelivery(false);
                }}
              >
                {activeOrder.smsUpdatesPhone ? 'SMS updates active ✓' : 'Get SMS updates'}
              </button>
            </div>
          </div>

          {/* Interactive Change Delivery Panel */}
          {showChangeDelivery && (
            <div
              style={{
                background: 'var(--color-bg-surface)',
                borderRadius: 20,
                padding: 24,
                border: '1px solid var(--color-border-default)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <span className="t-label-l">Update DHL courier instructions</span>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {[
                  'Leave with a neighbour',
                  'Safe place · Front porch',
                  `Redirect to DHL ServicePoint (${activeOrder.customer.city})`,
                  'Reschedule to Fri 6 Dec, 18:00–21:00',
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="t-label-m"
                    onClick={() => selectInstruction(opt)}
                    style={{
                      padding: '10px 16px',
                      borderRadius: 999,
                      background:
                        activeOrder.deliveryInstruction === opt
                          ? 'var(--color-bg-inverse)'
                          : 'var(--color-bg-canvas)',
                      color:
                        activeOrder.deliveryInstruction === opt
                          ? '#fff'
                          : 'var(--color-text-primary)',
                      border: '1px solid var(--color-border-default)',
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Interactive SMS Updates Form */}
          {showSmsForm && (
            <form
              onSubmit={handleSaveSms}
              style={{
                background: 'var(--color-bg-surface)',
                borderRadius: 20,
                padding: 20,
                border: '1px solid var(--color-border-default)',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                maxWidth: 540,
              }}
            >
              <input
                type="tel"
                required
                value={smsPhone}
                onChange={(e) => setSmsPhone(e.target.value)}
                placeholder="+46 70 123 45 67"
                className="t-body-m"
                style={{
                  flex: 1,
                  height: 44,
                  padding: '0 16px',
                  borderRadius: 999,
                  border: '1px solid var(--color-border-default)',
                }}
              />
              <button type="submit" className="btn btn-brand btn-m">
                Enable SMS alerts
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Tracking Body */}
      <section className="orbyt-container" style={{ padding: '0 48px 120px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 24, width: '100%' }}>
          {/* Left Column (Route Map + Progress + Activity) */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {/* Dark Route Map Card (Node 19:1962) */}
            <div
              style={{
                width: '100%',
                height: 380,
                borderRadius: 28,
                background: 'var(--color-bg-inverse)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: 860,
                  height: 380,
                  margin: '0 auto',
                }}
              >
                <div style={{ position: 'absolute', left: 0, top: 0, width: 860, height: 380 }}>
                  <img src={asset("afa7a.svg")} alt="Shipment route map" width={860} height={380} />
                </div>

                {/* Rotterdam label */}
                <div
                  style={{
                    position: 'absolute',
                    left: 110,
                    top: 310,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <span className="t-label-m" style={{ color: 'var(--color-text-inverse)' }}>
                    Rotterdam, NL
                  </span>
                  <span className="t-mono-spec" style={{ color: 'var(--color-text-tertiary)' }}>
                    ORBYT EU HUB
                  </span>
                </div>

                {/* Malmö label */}
                <div
                  style={{
                    position: 'absolute',
                    left: 480,
                    top: 104,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <span className="t-label-m" style={{ color: 'var(--color-text-inverse)' }}>
                    Malmö, SE
                  </span>
                  <span className="t-mono-spec" style={{ color: 'var(--color-text-tertiary)' }}>
                    NOW · 09:42
                  </span>
                </div>

                {/* Destination label */}
                <div
                  style={{
                    position: 'absolute',
                    left: 660,
                    top: 130,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <span className="t-label-m" style={{ color: 'var(--color-text-inverse)' }}>
                    {activeOrder.customer.city},{' '}
                    {activeOrder.customer.country === 'Sweden'
                      ? 'SE'
                      : activeOrder.customer.country}
                  </span>
                  <span className="t-mono-spec" style={{ color: 'var(--color-text-tertiary)' }}>
                    TOMORROW
                  </span>
                </div>
              </div>

              {/* Estimated badge */}
              <div
                style={{
                  position: 'absolute',
                  left: 32,
                  top: 32,
                  background: 'var(--color-bg-inverse-raised)',
                  borderRadius: 16,
                  padding: '16px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 4,
                }}
              >
                <span className="t-mono-label" style={{ color: 'var(--color-text-tertiary)' }}>
                  ESTIMATED
                </span>
                <span className="t-label-l" style={{ color: 'var(--color-text-inverse)' }}>
                  Thu 5 Dec, 10:00 to 14:00
                </span>
              </div>
            </div>

            {/* 5-step Progress Card */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', width: '100%' }}>
                {[
                  { label: 'Ordered', date: '2 Dec', status: 'done' },
                  { label: 'Packed', date: '3 Dec', status: 'done' },
                  { label: 'Shipped', date: '3 Dec', status: 'done' },
                  { label: 'In transit', date: '4 Dec', status: 'current' },
                  { label: 'Delivered', date: '5 Dec', status: 'upcoming' },
                ].map((s, idx) => (
                  <React.Fragment key={s.label}>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 999,
                          background:
                            s.status === 'done'
                              ? 'var(--color-bg-inverse)'
                              : s.status === 'current'
                              ? 'var(--color-bg-brand)'
                              : 'var(--color-bg-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {s.status === 'done' && (
                          <img src={asset("8d980.svg")} alt="" width={14} height={14} />
                        )}
                      </div>
                      <span
                        className="t-label-m"
                        style={{
                          color:
                            s.status === 'upcoming'
                              ? 'var(--color-text-tertiary)'
                              : 'var(--color-text-primary)',
                        }}
                      >
                        {s.label}
                      </span>
                      <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                        {s.date}
                      </span>
                    </div>

                    {idx < 4 && (
                      <div style={{ flex: 1, paddingTop: 13 }}>
                        <div
                          style={{
                            width: '100%',
                            height: 2,
                            background:
                              idx < 3 ? 'var(--color-bg-inverse)' : 'var(--color-bg-subtle)',
                          }}
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Shipment Activity Card */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <h2 className="t-h4">Shipment activity</h2>

              {ACTIVITY_LOG.map((entry) => (
                <div
                  key={entry.time}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 20, width: '100%' }}
                >
                  <span
                    className="t-mono-spec"
                    style={{ width: 180, flexShrink: 0, color: 'var(--color-text-secondary)' }}
                  >
                    {entry.time}
                  </span>
                  <div style={{ paddingTop: 4 }}>
                    <img
                      src={entry.active ? asset('cee99.svg') : asset('f9463.svg')}
                      alt=""
                      width={10}
                      height={10}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <span className="t-label-m">{entry.title}</span>
                    <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                      {entry.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (420px) */}
          <div
            className="sticky-below-header"
            style={{
              width: 420,
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            {/* In this package */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              <h2 className="t-h4">In this package</h2>
              {activeOrder.items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/product/${item.productSlug || 'halo-one'}`)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    width: '100%',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 14,
                      overflow: 'hidden',
                      flexShrink: 0,
                      background: 'var(--color-bg-subtle)',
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
            </div>

            {/* Delivering to */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                borderRadius: 24,
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 18,
              }}
            >
              <h2 className="t-h4">Delivering to</h2>
              <div className="t-body-m">
                <p>
                  {activeOrder.customer.firstName} {activeOrder.customer.lastName}
                </p>
                <p>
                  {activeOrder.customer.street}, {activeOrder.customer.postalCode}{' '}
                  {activeOrder.customer.city}
                </p>
              </div>
              <button
                type="button"
                className="t-label-s"
                style={{ textDecoration: 'underline', textAlign: 'left' }}
                onClick={() => setShowChangeDelivery(true)}
              >
                {activeOrder.deliveryInstruction}
              </button>
            </div>

            {/* Need a hand? */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-brand-soft)',
                borderRadius: 24,
                padding: 28,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 12,
              }}
            >
              <h2 className="t-h4">Need a hand?</h2>
              <p
                className="t-body-m"
                style={{ color: 'var(--color-text-secondary)', width: 340 }}
              >
                Chat with us 24/7 in English, Svenska, Deutsch or Français.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-m"
                onClick={() => setSupportChatOpen(true)}
              >
                <span>Start a chat</span>
                <img src={asset("7a266.svg")} alt="" width={18} height={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
