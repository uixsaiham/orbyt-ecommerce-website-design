import { asset } from '../assets';
import React, { useState } from 'react';
import { CATALOG } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Badge, Footer, Header, ProductCard, ProductCardData } from '../components/SharedUI';

const CATEGORIES = [
  { name: 'Audio', image: asset('fc2dd.png'), to: '/category/audio' },
  { name: 'Phones', image: asset('3ccda.png'), to: '/category/phones' },
  { name: 'Laptops', image: asset('90a64.png'), to: '/category/laptops' },
  { name: 'Wearables', image: asset('5bb79.png'), to: '/category/wearables' },
  { name: 'Cameras', image: asset('34896.png'), to: '/category/cameras' },
  { name: 'Gaming', image: asset('dfa6d.png'), to: '/category/gaming' },
];

const NEW_ARRIVALS_TABS = ['All', 'Audio', 'Wearables', 'Computing', 'Cameras'] as const;

const NEW_ARRIVALS: (ProductCardData & { tab: string })[] = [
  {
    id: 'halo-one',
    productSlug: 'halo-one',
    name: 'Halo One Wireless',
    spec: 'ANC · 60H · LDAC',
    price: '$349',
    unitPriceEur: 329,
    image: asset('a9724.png'),
    badgeText: 'NEW',
    badgeTone: 'Brand',
    tab: 'Audio',
  },
  {
    id: 'pulse-buds-pro',
    productSlug: 'pulse-buds-pro',
    name: 'Pulse Buds Pro',
    spec: 'ANC · IP55 · 8H',
    price: '$179',
    wasPrice: '$229',
    unitPriceEur: 169,
    wasPriceEur: 209,
    image: asset('fc2dd.png'),
    badgeText: '-20%',
    badgeTone: 'Sale',
    tab: 'Audio',
  },
  {
    id: 'orbit-watch-2',
    productSlug: 'orbit-watch-2',
    name: 'Orbit Watch 2',
    spec: 'GPS · AMOLED · 7 DAYS',
    price: '$299',
    unitPriceEur: 279,
    image: asset('5bb79.png'),
    tab: 'Wearables',
  },
  {
    id: 'nova-x-phone',
    productSlug: 'nova-x-phone',
    name: 'Nova X Phone',
    spec: '6.3" OLED · 256 GB',
    price: '$899',
    unitPriceEur: 849,
    image: asset('3ccda.png'),
    badgeText: 'BEST SELLER',
    badgeTone: 'Ink',
    tab: 'Computing',
  },
];

const BESTSELLERS: (ProductCardData & { tab: string })[] = [
  {
    id: 'aero-14-laptop',
    productSlug: 'aero-14-laptop',
    name: 'Aero 14 Laptop',
    spec: 'M-SERIES · 16 GB · 1 TB',
    price: '$1,299',
    unitPriceEur: 1199,
    image: asset('90a64.png'),
    badgeText: 'FREE SHIPPING',
    badgeTone: 'Neutral',
    tab: 'Computing',
  },
  {
    id: 'frame-z-camera',
    productSlug: 'frame-z-camera',
    name: 'Frame Z Camera',
    spec: '24 MP · 4K60 · IBIS',
    price: '$1,049',
    unitPriceEur: 979,
    image: asset('34896.png'),
    tab: 'Cameras',
  },
  {
    id: 'echo-cylinder',
    productSlug: 'echo-cylinder',
    name: 'Echo Cylinder',
    spec: '360° · 24H · IP67',
    price: '$199',
    unitPriceEur: 189,
    image: asset('4528c.png'),
    badgeText: 'ONLY 3 LEFT',
    badgeTone: 'Warning',
    tab: 'Audio',
  },
  {
    id: 'key75-wireless',
    productSlug: 'key75-wireless',
    name: 'Key75 Wireless',
    spec: 'HOT-SWAP · 3 MODES',
    price: '$149',
    wasPrice: '$175',
    unitPriceEur: 139,
    wasPriceEur: 165,
    image: asset('dfa6d.png'),
    badgeText: '-15%',
    badgeTone: 'Sale',
    tab: 'Computing',
  },
];

export function HomeScreen() {
  const { navigate, setFilmOpen, setTradeInOpen } = useStore();
  const [activeTab, setActiveTab] = useState<(typeof NEW_ARRIVALS_TABS)[number]>('All');

  const visibleNewArrivals: ProductCardData[] =
    activeTab === 'All'
      ? NEW_ARRIVALS
      : CATALOG.filter((item) => item.homeTab === activeTab)
          .slice(0, 4)
          .map((c) => ({
            id: c.slug,
            productSlug: c.slug,
            name: c.name,
            spec: c.spec,
            unitPriceEur: c.priceEur,
            wasPriceEur: c.wasPriceEur,
            image: c.image,
            badgeText: c.badgeText,
            badgeTone: c.badgeTone,
            score: c.score,
            reviewCount: c.reviewCount,
          }));

  return (
    <div className="orbyt-page">
      <Header theme="Dark" overlayHero />

      {/* Dark Hero (Full-bleed x 860) */}
      <section
        className="orbyt-band-inverse"
        style={{ height: 860, position: 'relative', overflow: 'hidden', flexShrink: 0 }}
      >
        <div className="orbyt-container" style={{ height: 860, position: 'relative' }}>
          {/* Hero image anchored seamlessly to right with multi-edge vignette */}
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 96,
              width: 'min(82vw, 1320px)',
              height: 730,
              pointerEvents: 'none',
            }}
          >
            <img
              src={asset("308f5.png")}
              alt="Halo One Wireless"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center right',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 120,
                background: 'linear-gradient(to bottom, #0e0f12 0%, rgba(14, 15, 18, 0) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                left: 0,
                width: '52%',
                background:
                  'linear-gradient(to right, #0e0f12 0%, rgba(14, 15, 18, 0.85) 35%, rgba(14, 15, 18, 0) 100%)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 90,
                background: 'linear-gradient(to top, #0e0f12 0%, rgba(14, 15, 18, 0) 100%)',
              }}
            />
          </div>

          {/* Hero copy */}
          <div
            style={{
              position: 'absolute',
              left: 48,
              top: 240,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 28,
              zIndex: 5,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Badge text="NEW" tone="Brand" />
              <span className="t-mono-label" style={{ color: 'var(--color-text-tertiary)' }}>
                HALO ONE · ADAPTIVE ANC
              </span>
            </div>

            <h1 className="t-display-xl" style={{ color: 'var(--color-text-inverse)' }}>
              <span style={{ display: 'block' }}>Silence,</span>
              <span style={{ display: 'block' }}>reshaped.</span>
            </h1>

            <p
              className="t-body-l"
              style={{ color: 'var(--color-text-tertiary)', width: 470 }}
            >
              Studio-grade sound with noise cancelling that adapts 200 times a second. 60 hours of
              battery. Three finishes.
            </p>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <button
                type="button"
                className="btn btn-brand btn-l"
                onClick={() => navigate('/product/halo-one')}
              >
                <span>Shop Halo One</span>
                <img src={asset("21ff4.svg")} alt="" width={20} height={20} />
              </button>
              <button
                type="button"
                className="btn btn-outline-inverse btn-l"
                onClick={() => navigate('/compare')}
              >
                <span>Compare models</span>
              </button>
            </div>

            <p
              className="t-body-s"
              style={{ color: 'var(--color-text-tertiary)', whiteSpace: 'pre' }}
            >
              {'From $349  ·  € 329  ·  £ 289   Free express shipping to 60+ countries'}
            </p>
          </div>

          {/* Stats */}
          <div
            style={{
              position: 'absolute',
              left: 48,
              top: 740,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 56,
              zIndex: 5,
            }}
          >
            {[
              { value: '60h', label: 'Battery life' },
              { value: '−32 dB', label: 'Adaptive ANC' },
              { value: '250 g', label: 'Featherweight' },
              { value: 'LDAC', label: 'Hi-res wireless' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{ display: 'flex', flexDirection: 'column', gap: 4 }}
              >
                <span className="t-h3" style={{ color: 'var(--color-text-inverse)' }}>
                  {stat.value}
                </span>
                <span className="t-body-s" style={{ color: 'var(--color-text-tertiary)' }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="orbyt-band-subtle">
        <div
          className="orbyt-container"
          style={{
            padding: '32px 48px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
          }}
        >
          {[
            {
              icon: asset('1e0da.svg'),
              title: 'Free express shipping',
              sub: '60+ countries over $99',
            },
            {
              icon: asset('5f52b.svg'),
              title: 'Local prices, duties included',
              sub: 'No surprise fees at delivery',
            },
            {
              icon: asset('52c39.svg'),
              title: '2-year global warranty',
              sub: 'Repairs in 40 service hubs',
            },
            {
              icon: asset('2fc9c.svg'),
              title: '30-day free returns',
              sub: 'Prepaid label in your country',
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{ display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: 'var(--color-bg-surface)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img src={item.icon} alt="" width={20} height={20} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <p className="t-label-m" style={{ color: 'var(--color-text-primary)' }}>
                  {item.title}
                </p>
                <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="orbyt-container" style={{ padding: '112px 48px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                SHOP BY CATEGORY
              </span>
              <h2 className="t-h1">Find your next device</h2>
            </div>
            <button
              type="button"
              className="t-label-l header-link"
              onClick={() => navigate('/category/all')}
            >
              All categories
            </button>
          </div>

          <div style={{ display: 'flex', gap: 16, width: '100%' }}>
            {CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                className="category-card"
                onClick={() => navigate(cat.to)}
                style={{
                  flex: '1 1 0',
                  minWidth: 0,
                  minHeight: 260,
                  padding: 20,
                  borderRadius: 20,
                  background: 'var(--color-bg-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 16,
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                  }}
                >
                  <span className="t-label-l">{cat.name}</span>
                  <span
                    className="category-card-arrow"
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 999,
                      background: 'var(--color-bg-surface)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img src={asset("94ab6.svg")} alt="" width={16} height={16} />
                  </span>
                </div>
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '180 / 170',
                    minHeight: 170,
                    borderRadius: 14,
                    overflow: 'hidden',
                  }}
                >
                  <img
                    className="category-card-image"
                    src={cat.image}
                    alt={cat.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="orbyt-container" style={{ padding: '96px 48px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                JUST LANDED
              </span>
              <h2 className="t-h1">New arrivals</h2>
            </div>
            <button
              type="button"
              className="t-label-l header-link"
              onClick={() => navigate('/category/all')}
            >
              Shop all new
            </button>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 28 }}>
            {NEW_ARRIVALS_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  className={`orbyt-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  <span
                    className="t-label-l"
                    style={{
                      color: isActive
                        ? 'var(--color-text-primary)'
                        : 'var(--color-text-secondary)',
                    }}
                  >
                    {tab}
                  </span>
                  <span
                    className="orbyt-tab-indicator"
                    style={{
                      background: isActive ? 'var(--color-bg-inverse)' : 'var(--color-bg-surface)',
                    }}
                  />
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 24,
              width: '100%',
            }}
          >
            {visibleNewArrivals.map((product) => (
              <ProductCard key={product.id} item={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Bento */}
      <section className="orbyt-container" style={{ padding: '112px 48px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              THE HALO EDIT
            </span>
            <h2 className="t-h1">Made for the way you move</h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'stretch', gap: 16, width: '100%' }}>
            {/* Lifestyle tile */}
            <div
              style={{
                flex: '1 1 0',
                minWidth: 0,
                minHeight: 640,
                borderRadius: 28,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <img
                src={asset("c55bc.png")}
                alt="City mode, on."
                style={{
                  position: 'absolute',
                  inset: 0,
                  top: -64,
                  width: '100%',
                  height: 'calc(100% + 64px)',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: 320,
                  background: 'linear-gradient(to bottom, rgba(0, 0, 0, 0), rgba(0, 0, 0, 0.65))',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: 40,
                  bottom: 44,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 16,
                }}
              >
                <h3 className="t-h2" style={{ color: 'var(--color-text-inverse)' }}>
                  City mode, on.
                </h3>
                <button
                  type="button"
                  className="btn btn-outline btn-m"
                  onClick={() => setFilmOpen(true)}
                >
                  <span>Watch the film</span>
                  <img src={asset("5e13c.svg")} alt="" width={18} height={18} />
                </button>
              </div>
            </div>

            {/* Right bento stack */}
            <div
              style={{
                flex: '1 1 0',
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              {/* Finishes tile */}
              <div
                style={{
                  background: 'var(--color-bg-surface)',
                  borderRadius: 28,
                  padding: 32,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 20,
                  width: '100%',
                }}
              >
                <h3 className="t-h3">Three finishes. One you.</h3>
                <div style={{ display: 'flex', gap: 12, width: '100%' }}>
                  {[
                    { label: 'Graphite', img: asset('a9724.png') },
                    { label: 'Porcelain', img: asset('27ebc.png') },
                    { label: 'Signal', img: asset('96af7.png') },
                  ].map((finish) => (
                    <div
                      key={finish.label}
                      onClick={() => navigate('/product/halo-one', { finish: finish.label })}
                      style={{
                        flex: '1 1 0',
                        minWidth: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                        cursor: 'pointer',
                      }}
                    >
                      <div
                        style={{
                          width: '100%',
                          aspectRatio: '196 / 170',
                          minHeight: 170,
                          borderRadius: 18,
                          overflow: 'hidden',
                          background: 'var(--color-bg-subtle)',
                        }}
                      >
                        <img
                          src={finish.img}
                          alt={finish.label}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <span className="t-label-m">{finish.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Speaker / Trade-in tile */}
              <div
                onClick={() => setTradeInOpen(true)}
                style={{
                  background: 'var(--color-bg-inverse)',
                  height: 212,
                  borderRadius: 28,
                  position: 'relative',
                  overflow: 'hidden',
                  width: '100%',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 0,
                    width: 212,
                    height: 212,
                  }}
                >
                  <img
                    src={asset("4528c.png")}
                    alt="Trade in"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: 32,
                    top: 36,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 8,
                  }}
                >
                  <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                    TRADE IN, LEVEL UP
                  </span>
                  <div className="t-h3" style={{ color: 'var(--color-text-inverse)' }}>
                    <p>Up to $200 credit</p>
                    <p>for your old device.</p>
                  </div>
                  <span
                    className="t-label-m"
                    style={{ color: 'var(--color-text-inverse)', textDecoration: 'underline' }}
                  >
                    Get an instant quote
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="orbyt-container" style={{ padding: '112px 48px 120px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                MOST LOVED
              </span>
              <h2 className="t-h1">Bestsellers worldwide</h2>
            </div>
            <button
              type="button"
              className="t-label-l header-link"
              onClick={() => navigate('/category/all')}
            >
              View all
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 24,
              width: '100%',
            }}
          >
            {BESTSELLERS.map((product) => (
              <ProductCard key={product.id} item={product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
