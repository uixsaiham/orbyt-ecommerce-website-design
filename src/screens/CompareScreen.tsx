import { asset } from '../assets';
import React, { useState } from 'react';
import { CATALOG, getProductBySlug } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { Badge, BadgeTone, Footer, Header } from '../components/SharedUI';

const COMPARE_BADGE_OVERRIDES: Record<string, { text: string; tone: BadgeTone; nameOverride?: string; priceEurOverride?: number }> = {
  'halo-one': { text: 'BEST OVERALL', tone: 'Brand', nameOverride: 'Halo One', priceEurOverride: 329 },
  'halo-one-porcelain': { text: 'FOR CREATORS', tone: 'Neutral', nameOverride: 'Halo One Studio', priceEurOverride: 389 },
  'pulse-buds-pro': { text: 'MOST PORTABLE', tone: 'Neutral', nameOverride: 'Pulse Buds Pro', priceEurOverride: 169 },
};

const SPEC_KEYS: {
  label: string;
  key: keyof (typeof CATALOG)[0]['compareSpecs'];
  preferredValues?: string[];
}[] = [
  { label: 'TYPE', key: 'type' },
  { label: 'NOISE CANCELLING', key: 'anc', preferredValues: ['Adaptive, −35 dB'] },
  { label: 'BATTERY', key: 'battery', preferredValues: ['60 h', '200 h', '168 h (7 days)'] },
  { label: 'HI-RES CODECS', key: 'codecs', preferredValues: ['LDAC + lossless USB-C', 'LDAC, aptX Lossless'] },
  { label: 'SPATIAL AUDIO', key: 'spatial' },
  { label: 'WATER RESISTANCE', key: 'water', preferredValues: ['IP55', 'IP67', 'IP68', '5 ATM / IP68'] },
  { label: 'WEIGHT', key: 'weight', preferredValues: ['5.2 g per bud', '38 g'] },
  { label: 'MULTIPOINT', key: 'multipoint' },
  { label: 'WARRANTY', key: 'warranty' },
];

export function CompareScreen() {
  const {
    compareSlugs,
    addToCompare,
    removeFromCompare,
    resetCompare,
    addToCart,
    navigate,
    formatEur,
  } = useStore();
  const [highlightDiff, setHighlightDiff] = useState(true);
  const [pickerOpen, setPickerOpen] = useState(false);

  const models = compareSlugs.map((slug) => getProductBySlug(slug));
  const availableToAdd = CATALOG.filter((p) => !compareSlugs.includes(p.slug));

  return (
    <div className="orbyt-page">
      <Header theme="Light" />

      {/* Header Row */}
      <section className="orbyt-container" style={{ padding: '56px 48px 40px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
              COMPARE · {models.length} OF 4
            </span>
            <h1 className="t-display-l">Compare headphones</h1>
          </div>

          <button
            type="button"
            onClick={() => setHighlightDiff((v) => !v)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}
          >
            <img
              src={highlightDiff ? asset('ddcb1.svg') : asset('aa332.svg')}
              alt=""
              width={40}
              height={24}
            />
            <span className="t-label-m">Highlight differences</span>
          </button>
        </div>
      </section>

      {/* Compare Table */}
      <section className="orbyt-container" style={{ padding: '0 48px 120px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          {/* Top Product Cards Row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 24,
              paddingBottom: 32,
              width: '100%',
            }}
          >
            <div
              style={{
                width: 260,
                flexShrink: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 14,
                position: 'relative',
              }}
            >
              <p className="t-body-m" style={{ color: 'var(--color-text-secondary)', width: 220 }}>
                Pick up to 4 products to compare side by side.
              </p>

              {models.length < 4 && availableToAdd.length > 0 && (
                <button
                  type="button"
                  className="btn btn-outline btn-m"
                  onClick={() => setPickerOpen((o) => !o)}
                >
                  + Add product ({4 - models.length} left)
                </button>
              )}

              {pickerOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: 112,
                    left: 0,
                    width: 260,
                    maxHeight: 280,
                    overflowY: 'auto',
                    borderRadius: 16,
                    background: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border-default)',
                    boxShadow: 'var(--elevation-3)',
                    padding: 8,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    zIndex: 40,
                  }}
                >
                  {availableToAdd.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      onClick={() => {
                        addToCompare(item.slug, false);
                        setPickerOpen(false);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: 8,
                        borderRadius: 10,
                        background: 'var(--color-bg-canvas)',
                        textAlign: 'left',
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover' }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p className="t-label-s">{item.name}</p>
                        <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                          {formatEur(item.priceEur, false)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {(models.length !== 3 ||
                compareSlugs.join(',') !== 'halo-one,halo-one-porcelain,pulse-buds-pro') && (
                <button
                  type="button"
                  className="t-label-s"
                  onClick={resetCompare}
                  style={{ textDecoration: 'underline', color: 'var(--color-text-secondary)' }}
                >
                  Reset default 3 models
                </button>
              )}
            </div>

            {models.map((m, idx) => {
              const override = COMPARE_BADGE_OVERRIDES[m.slug];
              const displayTitle = override?.nameOverride || m.name;
              const unitPrice = override?.priceEurOverride ?? m.priceEur;
              const badgeText = override?.text || m.badgeText || m.category.toUpperCase();
              const badgeTone = override?.tone || m.badgeTone || 'Neutral';

              return (
                <div
                  key={m.slug}
                  style={{
                    flex: '1 1 0',
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 14,
                  }}
                >
                  <div
                    onClick={() => navigate(`/product/${m.slug}`)}
                    style={{
                      width: '100%',
                      aspectRatio: '337 / 300',
                      minHeight: 280,
                      borderRadius: 24,
                      background: 'var(--color-bg-subtle)',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={m.image}
                      alt={displayTitle}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {models.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Remove ${displayTitle}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromCompare(m.slug);
                        }}
                        style={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          width: 32,
                          height: 32,
                          borderRadius: 999,
                          background: 'var(--color-bg-surface)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <img src={asset("4ac68.svg")} alt="" width={14} height={14} />
                      </button>
                    )}
                  </div>

                  <Badge text={badgeText} tone={badgeTone} />
                  <h2
                    className="t-h3"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/product/${m.slug}`)}
                  >
                    {displayTitle}
                  </h2>
                  <span className="t-price-m">{formatEur(unitPrice, false)}</span>

                  <button
                    type="button"
                    className={`btn btn-m ${idx === 0 ? 'btn-primary' : 'btn-outline'}`}
                    style={{ width: '100%' }}
                    onClick={() =>
                      addToCart(
                        {
                          id: `compare-${m.slug}`,
                          productSlug: m.slug,
                          name: displayTitle,
                          variantBag: `${m.finishes[0]?.label || 'Standard'} · ${m.models[0]?.label || 'Standard'}`,
                          variantCompact: m.finishes[0]?.label || 'Standard',
                          unitPriceEur: unitPrice,
                          image: m.image,
                        },
                        1,
                        true
                      )
                    }
                  >
                    Add to bag
                  </button>
                </div>
              );
            })}
          </div>

          {/* Spec Rows */}
          {SPEC_KEYS.map((row) => {
            const values = models.map((m) => m.compareSpecs[row.key]);
            const uniqueCount = new Set(values).size;
            const hasDiff =
              uniqueCount > 1 &&
              row.key !== 'type' &&
              row.key !== 'multipoint' &&
              row.key !== 'warranty';
            const showRowSurface = highlightDiff && hasDiff;

            return (
              <div
                key={row.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  padding: 20,
                  borderTop: '1px solid var(--color-border-default)',
                  background: showRowSurface ? 'var(--color-bg-surface)' : 'transparent',
                  width: '100%',
                }}
              >
                <span
                  className="t-mono-label"
                  style={{ width: 260, flexShrink: 0, color: 'var(--color-text-secondary)' }}
                >
                  {row.label}
                </span>

                {values.map((val, idx) => {
                  const isHighlighted =
                    highlightDiff &&
                    hasDiff &&
                    Boolean(row.preferredValues?.includes(val));
                  return (
                    <span
                      key={`${models[idx].slug}-${row.key}`}
                      className="t-body-m"
                      style={{
                        flex: '1 1 0',
                        minWidth: 0,
                        fontWeight: isHighlighted ? 600 : 400,
                        color: isHighlighted
                          ? 'var(--color-text-brand)'
                          : 'var(--color-text-primary)',
                      }}
                    >
                      {val}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>

      <Footer />
    </div>
  );
}
