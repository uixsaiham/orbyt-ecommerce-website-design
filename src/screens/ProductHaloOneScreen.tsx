import { asset } from '../assets';
import React, { useEffect, useState } from 'react';
import { getProductBySlug } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Badge, Footer, Header, QuantityStepper, Rating } from '../components/SharedUI';

const DETAIL_TABS = [
  'Overview',
  'Specs',
  'In the box',
  'Reviews (2,184)',
  'Shipping & returns',
] as const;

export function ProductHaloOneScreen() {
  const {
    productSlug,
    initialFinish,
    navigate,
    region,
    setRegionOpen,
    addToCart,
    addToCompare,
    wishlist,
    toggleWishlist,
    setArProductSlug,
    formatEur,
    showToast,
  } = useStore();

  const product = getProductBySlug(productSlug);

  const [finishIdx, setFinishIdx] = useState(0);
  const [thumbIdx, setThumbIdx] = useState(0);
  const [modelIdx, setModelIdx] = useState(0);
  const [bundleId, setBundleId] = useState<'single' | 'bundle'>(
    product.slug === 'halo-one' ? 'bundle' : 'single'
  );
  const [careSelected, setCareSelected] = useState(false);
  const [qty, setQty] = useState(1);
  const [activeDetailTab, setActiveDetailTab] =
    useState<(typeof DETAIL_TABS)[number]>('Overview');

  const [reviews, setReviews] = useState([
    {
      title: "Quietest commute I've had",
      body: 'The ANC handles the metro without that pressure feeling. Battery lasted my whole week of travel.',
      author: 'Maya L.',
      meta: '· Stockholm, SE · Verified buyer',
    },
    {
      title: 'Shipping was faster than local',
      body: 'Arrived in 3 days with no customs fees. The Travel Bundle case is excellent.',
      author: 'Daniel K.',
      meta: '· Toronto, CA · Verified buyer',
    },
  ]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewBody, setReviewBody] = useState('');
  const [reviewName, setReviewName] = useState('');

  useEffect(() => {
    const fIdx = initialFinish
      ? Math.max(
          0,
          product.finishes.findIndex(
            (f) => f.label.toLowerCase() === initialFinish.toLowerCase()
          )
        )
      : 0;
    setFinishIdx(fIdx);
    setThumbIdx(0);
    setModelIdx(0);
    setBundleId(product.slug === 'halo-one' ? 'bundle' : 'single');
    setCareSelected(false);
    setQty(1);
    setActiveDetailTab('Overview');
  }, [product.slug, initialFinish]);

  const selectedFinish = product.finishes[finishIdx] || product.finishes[0];
  const selectedModel = product.models[modelIdx] || product.models[0];
  const selectedBundle =
    product.bundles.find((b) => b.id === bundleId) || product.bundles[0];

  const galleryThumbs = [
    selectedFinish.image,
    ...product.gallery.slice(1, 5),
  ].slice(0, 5);

  const basePriceEur = product.priceEur + (selectedModel?.deltaEur || 0);
  const bundlePriceEur = basePriceEur + (selectedBundle?.deltaEur || 0);
  const unitPriceEur = bundlePriceEur + (careSelected ? product.carePriceEur : 0);
  const lineTotalEur = unitPriceEur * qty;

  const isWished = !!wishlist[product.slug];

  const handleSelectFinish = (idx: number) => {
    setFinishIdx(idx);
    setThumbIdx(0);
  };

  const handleAddToBag = () => {
    const careLabel = careSelected ? ' · ORBYT Care 2 years' : '';
    addToCart(
      {
        id: `${product.slug}-${selectedFinish.id.toLowerCase()}-${selectedModel.id.toLowerCase()}-${bundleId}-${
          careSelected ? 'care' : 'nocare'
        }`,
        productSlug: product.slug,
        name: product.name,
        variantBag: `${selectedFinish.label} · ${selectedModel.label} · ${selectedBundle.title}${careLabel}`,
        variantCompact: `${selectedFinish.label} · ${selectedBundle.title}`,
        unitPriceEur,
        image: selectedFinish.image,
      },
      qty,
      true
    );
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewBody.trim()) return;
    setReviews((prev) => [
      {
        title: reviewTitle.trim(),
        body: reviewBody.trim(),
        author: reviewName.trim() || 'Alex M.',
        meta: `· ${region.city}, ${region.code} · Verified buyer`,
      },
      ...prev,
    ]);
    setReviewTitle('');
    setReviewBody('');
    setReviewName('');
    setShowReviewForm(false);
    showToast('Thank you — your review is live!');
  };

  const categoryTitle =
    product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <div className="orbyt-page">
      <Header theme="Light" />

      {/* Breadcrumbs */}
      <div className="orbyt-container" style={{ padding: '28px 48px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="t-body-s header-link"
            style={{ color: 'var(--color-text-secondary)' }}
            onClick={() => navigate('/')}
          >
            Home
          </button>
          <img src={asset("6abd6.svg")} alt="" width={14} height={14} />
          <button
            type="button"
            className="t-body-s header-link"
            style={{ color: 'var(--color-text-secondary)' }}
            onClick={() => navigate(`/category/${product.category}`)}
          >
            {categoryTitle}
          </button>
          {product.audioSubcat && (
            <>
              <img src={asset("6abd6.svg")} alt="" width={14} height={14} />
              <button
                type="button"
                className="t-body-s header-link"
                style={{ color: 'var(--color-text-secondary)' }}
                onClick={() => navigate(`/category/${product.category}`)}
              >
                {product.audioSubcat}
              </button>
            </>
          )}
          <img src={asset("6abd6.svg")} alt="" width={14} height={14} />
          <span className="t-body-s">{product.name}</span>
        </div>
      </div>

      {/* Buy Section */}
      <section className="orbyt-container" style={{ padding: '0 48px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 56, width: '100%' }}>
          {/* Gallery (820 x 780) */}
          <div
            className="sticky-below-header"
            style={{ display: 'flex', alignItems: 'flex-start', gap: 16, flexShrink: 0 }}
          >
            {/* Thumbs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {galleryThumbs.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setThumbIdx(idx)}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 14,
                    overflow: 'hidden',
                    border:
                      thumbIdx === idx
                        ? '2px solid var(--color-border-strong)'
                        : '2px solid transparent',
                    background: 'var(--color-bg-subtle)',
                  }}
                >
                  <img
                    src={src}
                    alt={`View ${idx + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: src.includes('c55bc') ? 'center top' : 'center',
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Main image stage */}
            <div
              style={{
                width: 724,
                height: 780,
                borderRadius: 28,
                background: 'var(--color-bg-subtle)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                }}
              >
                <img
                  src={galleryThumbs[thumbIdx]}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: galleryThumbs[thumbIdx]?.includes('c55bc')
                      ? 'center top'
                      : 'center',
                  }}
                />
              </div>

              {/* View in your room · AR */}
              <button
                type="button"
                onClick={() => setArProductSlug(product.slug)}
                style={{
                  position: 'absolute',
                  left: 24,
                  top: 24,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 12px',
                  borderRadius: 999,
                  background: 'var(--color-bg-inverse)',
                  color: 'var(--color-text-inverse)',
                }}
              >
                <img src={asset("cffdb.svg")} alt="" width={14} height={14} />
                <span className="t-label-s">View in your room · AR</span>
              </button>

              {/* Counter */}
              <div
                style={{
                  position: 'absolute',
                  left: 24,
                  top: 726,
                  padding: '6px 12px',
                  borderRadius: 999,
                  background: 'var(--color-bg-surface)',
                }}
              >
                <span className="t-mono-spec">
                  {thumbIdx + 1} / {galleryThumbs.length}
                </span>
              </div>

              {/* Prev / Next arrows */}
              <div
                style={{
                  position: 'absolute',
                  left: 604,
                  top: 712,
                  display: 'flex',
                  gap: 8,
                }}
              >
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setThumbIdx((i) => (i - 1 + galleryThumbs.length) % galleryThumbs.length)
                  }
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 999,
                    background: 'var(--color-bg-surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img src={asset("333ef.svg")} alt="" width={18} height={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => setThumbIdx((i) => (i + 1) % galleryThumbs.length)}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 999,
                    background: 'var(--color-bg-surface)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img src={asset("d5ca4.svg")} alt="" width={18} height={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Buy Box */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Badge
                  text={product.badgeText || 'NEW'}
                  tone={product.badgeTone || 'Brand'}
                />
                <Rating score={product.score} count={product.reviewCount} />
              </div>

              <h1 className="t-h1">{product.name}</h1>
              <p className="t-body-l" style={{ color: 'var(--color-text-secondary)' }}>
                {product.subtitle}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                  <span className="t-price-l">{formatEur(basePriceEur)}</span>
                  {product.wasPriceEur && (
                    <span
                      className="t-body-l"
                      style={{
                        color: 'var(--color-text-tertiary)',
                        textDecoration: 'line-through',
                      }}
                    >
                      {formatEur(product.wasPriceEur)}
                    </span>
                  )}
                </div>
                <p
                  className="t-body-s"
                  style={{ color: 'var(--color-text-secondary)', whiteSpace: 'pre' }}
                >
                  {`Duties and VAT included for ${region.country}  ·  or 4 × ${formatEur(
                    basePriceEur / 4
                  )} with Klarna`}
                </p>
              </div>
            </div>

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            {/* Finish */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="t-label-m">Finish</span>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  {selectedFinish.label}
                </span>
              </div>

              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                {product.finishes.map((f, idx) => {
                  const isSel = finishIdx === idx;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => handleSelectFinish(idx)}
                      style={{
                        background: 'var(--color-bg-surface)',
                        border: isSel
                          ? '2px solid var(--color-border-strong)'
                          : '1px solid var(--color-border-default)',
                        borderRadius: 14,
                        padding: '8px 8px 10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          width: 88,
                          height: 88,
                          borderRadius: 10,
                          overflow: 'hidden',
                          background: 'var(--color-bg-subtle)',
                        }}
                      >
                        <img
                          src={f.image}
                          alt={f.label}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>
                      <span className="t-label-s">{f.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Model */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="t-label-m">Model</span>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  {selectedModel.label}
                </span>
              </div>

              <div style={{ display: 'flex', gap: 12, width: '100%' }}>
                {product.models.map((m, idx) => {
                  const isSel = modelIdx === idx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      disabled={m.disabled}
                      onClick={() => setModelIdx(idx)}
                      style={{
                        flex: 1,
                        background: m.disabled
                          ? 'var(--color-bg-subtle)'
                          : 'var(--color-bg-surface)',
                        border: isSel
                          ? '2px solid var(--color-border-strong)'
                          : '1px solid var(--color-border-default)',
                        borderRadius: 14,
                        padding: '12px 16px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: 2,
                        color: m.disabled
                          ? 'var(--color-text-tertiary)'
                          : 'var(--color-text-primary)',
                        cursor: m.disabled ? 'not-allowed' : 'pointer',
                      }}
                    >
                      <span className="t-label-l">{m.label}</span>
                      <span
                        className="t-body-s"
                        style={{
                          color: m.disabled
                            ? 'var(--color-text-tertiary)'
                            : 'var(--color-text-secondary)',
                        }}
                      >
                        {m.deltaLabel
                          ? m.deltaLabel
                          : `+ ${formatEur(m.deltaEur, false)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bundle */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
              <span className="t-label-m">Bundle</span>

              {product.bundles.map((b) => {
                const isSel = bundleId === b.id;
                const bPriceEur = basePriceEur + b.deltaEur;
                const bImg = b.id === 'single' ? selectedFinish.image : b.image;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBundleId(b.id)}
                    style={{
                      width: '100%',
                      background: isSel
                        ? 'var(--color-bg-brand-soft)'
                        : 'var(--color-bg-surface)',
                      border: isSel
                        ? '2px solid var(--color-border-brand)'
                        : '1px solid var(--color-border-default)',
                      borderRadius: 20,
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      textAlign: 'left',
                    }}
                  >
                    <img
                      src={isSel ? asset('c6b1c.svg') : asset('150e2.svg')}
                      alt=""
                      width={20}
                      height={20}
                    />
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 10,
                        overflow: 'hidden',
                        flexShrink: 0,
                        background: 'var(--color-bg-subtle)',
                      }}
                    >
                      <img
                        src={bImg}
                        alt=""
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <span className="t-label-l">{b.title}</span>
                      <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                        {b.description}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                      <span className="t-price-m">{formatEur(bPriceEur, false)}</span>
                      {b.saveBadge && (
                        <span
                          className="t-mono-label"
                          style={{
                            padding: '2px 8px',
                            borderRadius: 999,
                            background: 'var(--color-bg-brand)',
                            color: 'var(--color-text-inverse)',
                          }}
                        >
                          {b.saveBadge}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Protection Plan */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="t-label-m">Protect it</span>
                <span className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Optional
                </span>
              </div>

              <button
                type="button"
                onClick={() => setCareSelected((v) => !v)}
                style={{
                  width: '100%',
                  background: 'var(--color-bg-surface)',
                  border: careSelected
                    ? '2px solid var(--color-border-strong)'
                    : '1px solid var(--color-border-default)',
                  borderRadius: 14,
                  padding: 16,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  textAlign: 'left',
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 6,
                    background: careSelected ? 'var(--color-bg-inverse)' : 'transparent',
                    border: careSelected ? 'none' : '1.5px solid var(--color-border-default)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  {careSelected && <img src={asset("0da47.svg")} alt="" width={14} height={14} />}
                </span>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-label-m">ORBYT Care · 2 years</span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    Accidental damage and battery cover, worldwide
                  </span>
                </div>
                <span className="t-label-m">+ {formatEur(product.carePriceEur, false)}</span>
              </button>
            </div>

            {/* Add to Bag Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
              <QuantityStepper
                qty={qty}
                onDecrement={() => setQty((q) => Math.max(1, q - 1))}
                onIncrement={() => setQty((q) => q + 1)}
              />
              <button
                type="button"
                className="btn btn-primary btn-l"
                onClick={handleAddToBag}
                style={{ flex: 1, whiteSpace: 'pre' }}
              >
                <span>{`Add to bag  ·  ${formatEur(lineTotalEur, false)}`}</span>
                <img src={asset("671d3.svg")} alt="" width={20} height={20} />
              </button>
              <button
                type="button"
                aria-label="Save to wishlist"
                onClick={() => toggleWishlist(product.slug)}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 999,
                  background: isWished ? 'var(--color-bg-brand)' : 'var(--color-bg-surface)',
                  border: '1px solid var(--color-border-default)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <img
                  src={asset("53f1f.svg")}
                  alt=""
                  width={20}
                  height={20}
                  style={isWished ? { filter: 'brightness(0) invert(1)' } : undefined}
                />
              </button>
            </div>

            {/* Delivery Box */}
            <div
              style={{
                width: '100%',
                background: 'var(--color-bg-surface)',
                border: '1px solid var(--color-border-default)',
                borderRadius: 20,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <img src={asset("3327a.svg")} alt="" width={20} height={20} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-label-m">
                    Deliver to {region.city}, {region.country}
                  </span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    Prices in {region.currencyCode}
                  </span>
                </div>
                <button
                  type="button"
                  className="t-label-s"
                  style={{ textDecoration: 'underline' }}
                  onClick={() => setRegionOpen(true)}
                >
                  Change
                </button>
              </div>

              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <img src={asset("0453b.svg")} alt="" width={20} height={20} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-label-m">Express · Thu 5 Dec</span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-success)' }}>
                    Free, order within 4h 12m
                  </span>
                </div>
              </div>

              <div
                style={{
                  padding: '16px 20px',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <img src={asset("0109d.svg")} alt="" width={20} height={20} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-label-m">Duties and VAT included</span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    No fees at the door
                  </span>
                </div>
              </div>

              <div
                style={{
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <img src={asset("bc1de.svg")} alt="" width={20} height={20} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <span className="t-label-m">30-day free returns</span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    Prepaid label, any country
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="orbyt-container" style={{ padding: '120px 48px 0' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {/* Tabs */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 36, flexWrap: 'wrap' }}>
            {DETAIL_TABS.map((tab) => {
              const isActive = activeDetailTab === tab;
              const labelText =
                tab === 'Reviews (2,184)' ? `Reviews ${product.reviewCount}` : tab;
              return (
                <button
                  key={tab}
                  type="button"
                  className={`orbyt-tab ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveDetailTab(tab)}
                >
                  <span
                    className="t-label-l"
                    style={{
                      color: isActive
                        ? 'var(--color-text-primary)'
                        : 'var(--color-text-secondary)',
                    }}
                  >
                    {labelText}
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

          {/* Dedicated "In the box" tab panel */}
          {activeDetailTab === 'In the box' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: 16,
                paddingBottom: 64,
              }}
            >
              {[
                { name: product.name, desc: 'Factory calibrated & charged to 80%', img: selectedFinish.image },
                { name: 'Protective Travel Pouch', desc: 'Recycled ballistic nylon shell', img: asset('f270d.png') },
                { name: 'Braided USB-C Cable', desc: '1.2 m lossless audio & fast charge', img: asset('eb0d5.png') },
                { name: 'Quick Start & Global Warranty', desc: '2-year coverage in 40 hubs', img: asset('308f5.png') },
              ].map((boxItem) => (
                <div
                  key={boxItem.name}
                  style={{
                    background: 'var(--color-bg-surface)',
                    borderRadius: 24,
                    padding: 20,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                  }}
                >
                  <img
                    src={boxItem.img}
                    alt={boxItem.name}
                    style={{
                      width: '100%',
                      height: 180,
                      objectFit: 'cover',
                      borderRadius: 16,
                      background: 'var(--color-bg-subtle)',
                    }}
                  />
                  <span className="t-label-l">{boxItem.name}</span>
                  <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                    {boxItem.desc}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Dedicated "Shipping & returns" tab panel */}
          {activeDetailTab === 'Shipping & returns' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 20,
                paddingBottom: 64,
              }}
            >
              {[
                {
                  badge: 'EXPRESS DDP',
                  title: `Free express to ${region.country}`,
                  desc: `${region.delivery}. Dispatched within 24 hours from our regional hub with full DHL / UPS live tracking.`,
                },
                {
                  badge: 'ZERO CUSTOMS SURPRISES',
                  title: 'Duties & VAT prepaid',
                  desc: `All prices in ${region.currencyCode} include import duties, local VAT/GST, and carrier clearance fees.`,
                },
                {
                  badge: '30-DAY HOME TRIAL',
                  title: 'Free prepaid returns',
                  desc: 'Listen at home for 30 days. Generate a prepaid courier label in two clicks for a full refund.',
                },
              ].map((card) => (
                <div
                  key={card.badge}
                  style={{
                    background: 'var(--color-bg-surface)',
                    borderRadius: 24,
                    padding: 28,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                    {card.badge}
                  </span>
                  <h3 className="t-h4">{card.title}</h3>
                  <p className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Feature Bento (shown on Overview) */}
          {activeDetailTab === 'Overview' && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, width: '100%' }}>
              <div
                style={{
                  flex: '1 1 0',
                  minWidth: 0,
                  height: 520,
                  borderRadius: 28,
                  background: 'var(--color-bg-inverse)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: -120,
                    top: 60,
                    width: 900,
                    height: 506,
                  }}
                >
                  <img
                    src={asset("308f5.png")}
                    alt="Adaptive ANC"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: 40,
                    top: 40,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                    ADAPTIVE ANC
                  </span>
                  <div className="t-h2" style={{ color: 'var(--color-text-inverse)' }}>
                    <p>−32 dB.</p>
                    <p>Even on the metro.</p>
                  </div>
                </div>
              </div>

              <div
                style={{
                  flex: '1 1 0',
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: 252,
                    borderRadius: 28,
                    background: 'var(--color-bg-surface)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', right: 0, top: 0, width: 252, height: 252 }}>
                    <img
                      src={asset("eb0d5.png")}
                      alt="Memory foam"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: 32,
                      top: 40,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                      MEMORY FOAM
                    </span>
                    <div className="t-h4">
                      <p>Wear it all day. 250 g with</p>
                      <p>pressure-mapped cushions.</p>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    width: '100%',
                    height: 252,
                    borderRadius: 28,
                    background: 'var(--color-bg-surface)',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'absolute', right: 0, top: 0, width: 252, height: 252 }}>
                    <img
                      src={asset("f270d.png")}
                      alt="Travel ready"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: 32,
                      top: 40,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                      TRAVEL READY
                    </span>
                    <div className="t-h4">
                      <p>Folds flat into a case</p>
                      <p>the size of a paperback.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tech Specs (shown on Overview & Specs) */}
          {(activeDetailTab === 'Overview' || activeDetailTab === 'Specs') && (
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 80,
                paddingTop: activeDetailTab === 'Specs' ? 8 : 40,
                paddingBottom: activeDetailTab === 'Specs' ? 80 : 0,
                width: '100%',
              }}
            >
              <div
                style={{
                  width: 360,
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                  TECH SPECS
                </span>
                <div className="t-h2">
                  <p>Every detail,</p>
                  <p>measured.</p>
                </div>
                <p
                  className="t-body-m"
                  style={{ color: 'var(--color-text-secondary)', width: 320 }}
                >
                  Compare {product.name} with other models side by side.
                </p>
                <button
                  type="button"
                  className="btn btn-outline btn-m"
                  onClick={() => addToCompare(product.slug, true)}
                >
                  <span>Compare models</span>
                  <img src={asset("48831.svg")} alt="" width={18} height={18} />
                </button>
              </div>

              <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                {product.specs.map((row) => (
                  <div
                    key={row.label}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 24,
                      padding: '18px 0',
                      borderBottom: '1px solid var(--color-border-default)',
                      width: '100%',
                    }}
                  >
                    <span
                      className="t-mono-label"
                      style={{ width: 220, flexShrink: 0, color: 'var(--color-text-secondary)' }}
                    >
                      {row.label}
                    </span>
                    <span className="t-body-m">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reviews (shown on Overview & Reviews) */}
          {(activeDetailTab === 'Overview' || activeDetailTab === 'Reviews (2,184)') && (
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 80,
                padding: '80px 0 120px',
                width: '100%',
              }}
            >
              <div
                style={{
                  width: 360,
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                  REVIEWS
                </span>
                <span className="t-display-l">{product.score}</span>
                <Rating score={product.score} count={product.reviewCount} />

                {[
                  { star: '5', width: 213.2, pct: '82%' },
                  { star: '4', width: 31.2, pct: '12%' },
                  { star: '3', width: 10.4, pct: '4%' },
                  { star: '2', width: 2.6, pct: '1%' },
                  { star: '1', width: 2.6, pct: '1%' },
                ].map((bar) => (
                  <div
                    key={bar.star}
                    style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}
                  >
                    <span className="t-mono-spec">{bar.star}</span>
                    <div
                      style={{
                        width: 260,
                        height: 6,
                        borderRadius: 3,
                        background: 'var(--color-bg-subtle)',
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
                          width: bar.width,
                          background: 'var(--color-bg-inverse)',
                        }}
                      />
                    </div>
                    <span className="t-mono-spec" style={{ color: 'var(--color-text-secondary)' }}>
                      {bar.pct}
                    </span>
                  </div>
                ))}

                <button
                  type="button"
                  className="btn btn-outline btn-m"
                  style={{ marginTop: 8 }}
                  onClick={() => setShowReviewForm((v) => !v)}
                >
                  {showReviewForm ? 'Cancel' : 'Write a review'}
                </button>
              </div>

              <div style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                {showReviewForm && (
                  <form
                    onSubmit={handleSubmitReview}
                    style={{
                      background: 'var(--color-bg-surface)',
                      borderRadius: 24,
                      padding: 24,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <h4 className="t-h4">Share your experience</h4>
                    <div style={{ display: 'flex', gap: 12 }}>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        className="t-body-s"
                        style={{
                          flex: 1,
                          height: 44,
                          padding: '0 14px',
                          borderRadius: 12,
                          border: '1px solid var(--color-border-default)',
                        }}
                      />
                      <input
                        type="text"
                        required
                        placeholder="Headline (e.g. Studio-grade clarity)"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        className="t-body-s"
                        style={{
                          flex: 2,
                          height: 44,
                          padding: '0 14px',
                          borderRadius: 12,
                          border: '1px solid var(--color-border-default)',
                        }}
                      />
                    </div>
                    <input
                      type="text"
                      required
                      placeholder="What stood out about sound, comfort, or shipping?"
                      value={reviewBody}
                      onChange={(e) => setReviewBody(e.target.value)}
                      className="t-body-s"
                      style={{
                        width: '100%',
                        height: 44,
                        padding: '0 14px',
                        borderRadius: 12,
                        border: '1px solid var(--color-border-default)',
                      }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button type="submit" className="btn btn-primary btn-m">
                        Publish review
                      </button>
                    </div>
                  </form>
                )}

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: 16,
                  }}
                >
                  {reviews.map((rev, idx) => (
                    <div
                      key={`${rev.author}-${idx}`}
                      style={{
                        background: 'var(--color-bg-surface)',
                        borderRadius: 24,
                        padding: 28,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        gap: 12,
                      }}
                    >
                      <Rating score={product.score} count={product.reviewCount} />
                      <h4 className="t-h4">{rev.title}</h4>
                      <p className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                        {rev.body}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span className="t-label-m">{rev.author}</span>
                        <span className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                          {rev.meta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
