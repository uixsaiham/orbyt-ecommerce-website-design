import { asset } from '../assets';
import React, { useEffect, useState } from 'react';
import { CATALOG, CatalogProduct } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import {
  Badge,
  Footer,
  Header,
  ProductCard,
  ProductCardData,
  Rating,
} from '../components/SharedUI';

const CATEGORY_META: Record<
  string,
  { title: string; totalCount: number; subcats: string[] }
> = {
  audio: {
    title: 'Audio',
    totalCount: 48,
    subcats: ['All audio', 'Over-ear', 'In-ear', 'Speakers', 'Studio', 'Accessories'],
  },
  phones: {
    title: 'Phones',
    totalCount: 14,
    subcats: ['All phones', 'Nova Series', 'Accessories'],
  },
  laptops: {
    title: 'Laptops',
    totalCount: 12,
    subcats: ['All laptops', 'Aero 14', 'Workstations'],
  },
  wearables: {
    title: 'Wearables',
    totalCount: 16,
    subcats: ['All wearables', 'Orbit Watch', 'Bands'],
  },
  cameras: {
    title: 'Cameras',
    totalCount: 9,
    subcats: ['All cameras', 'Full-frame', 'Lenses'],
  },
  gaming: {
    title: 'Gaming',
    totalCount: 18,
    subcats: ['All gaming', 'Keyboards', 'Audio'],
  },
  deals: {
    title: 'Deals',
    totalCount: 11,
    subcats: ['All deals', 'Audio deals', 'Refurbished'],
  },
  all: {
    title: 'All products',
    totalCount: 96,
    subcats: ['All', 'Audio', 'Computing', 'Wearables', 'Cameras'],
  },
};

const COLOR_NAMES = ['Graphite', 'Porcelain', 'Signal', 'Olive'];

function toCardData(p: CatalogProduct): ProductCardData {
  return {
    id: p.slug,
    productSlug: p.slug,
    name: p.name,
    spec: p.spec,
    unitPriceEur: p.priceEur,
    wasPriceEur: p.wasPriceEur,
    image: p.image,
    badgeText: p.badgeText,
    badgeTone: p.badgeTone,
    score: p.score,
    reviewCount: p.reviewCount,
  };
}

export function CategoryAudioScreen() {
  const {
    categorySlug,
    searchFilterQuery,
    setSearchFilterQuery,
    navigate,
    region,
    addToCart,
    addToCompare,
    formatEur,
  } = useStore();

  const meta = CATEGORY_META[categorySlug] || CATEGORY_META.audio;
  const [activeSubcat, setActiveSubcat] = useState(meta.subcats[0]);
  const [minPrice, setMinPrice] = useState(80);
  const [maxPrice, setMaxPrice] = useState(420);
  const [priceFilterActive, setPriceFilterActive] = useState(categorySlug === 'audio');
  const [selectedColor, setSelectedColor] = useState<string | null>(
    categorySlug === 'audio' ? 'Graphite' : null
  );
  const [checkedFilters, setCheckedFilters] = useState<Record<string, boolean>>(
    categorySlug === 'audio'
      ? { 'Adaptive ANC': true, 'Bluetooth 5.4': true }
      : {}
  );
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    inStock: true,
    ships48h: true,
    onSale: categorySlug === 'deals',
  });
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [sortBy, setSortBy] = useState<
    'Featured' | 'Price: Low to high' | 'Price: High to low' | 'Top rated'
  >('Featured');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [extraPagesLoaded, setExtraPagesLoaded] = useState(0);

  useEffect(() => {
    const m = CATEGORY_META[categorySlug] || CATEGORY_META.audio;
    setActiveSubcat(m.subcats[0]);
    setExtraPagesLoaded(0);
    if (categorySlug === 'audio' && !searchFilterQuery) {
      setMinPrice(80);
      setMaxPrice(420);
      setPriceFilterActive(false);
      setSelectedColor('Graphite');
      setCheckedFilters({ 'Adaptive ANC': true, 'Bluetooth 5.4': true });
      setToggles({ inStock: true, ships48h: true, onSale: false });
    } else {
      setMinPrice(0);
      setMaxPrice(1500);
      setPriceFilterActive(false);
      setSelectedColor(null);
      setCheckedFilters({});
      setToggles({ inStock: true, ships48h: true, onSale: categorySlug === 'deals' });
    }
  }, [categorySlug, searchFilterQuery]);

  const isDefaultAudioFigmaState =
    categorySlug === 'audio' &&
    !searchFilterQuery &&
    activeSubcat === 'All audio' &&
    !priceFilterActive &&
    selectedColor === 'Graphite' &&
    checkedFilters['Adaptive ANC'] &&
    checkedFilters['Bluetooth 5.4'] &&
    Object.values(checkedFilters).filter(Boolean).length === 2 &&
    !toggles.onSale &&
    sortBy === 'Featured' &&
    viewMode === 'grid' &&
    extraPagesLoaded === 0;

  // Build filtered catalog list
  let items = CATALOG.filter((p) => {
    if (categorySlug === 'deals') {
      if (!p.wasPriceEur && p.badgeTone !== 'Sale' && p.badgeText !== 'REFURBISHED') return false;
    } else if (categorySlug !== 'all') {
      if (p.category !== categorySlug) return false;
    }

    if (searchFilterQuery.trim()) {
      const q = searchFilterQuery.toLowerCase();
      const hay = `${p.name} ${p.spec} ${p.subtitle} ${p.category}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    if (categorySlug === 'audio' && activeSubcat !== 'All audio') {
      if (p.audioSubcat !== activeSubcat) return false;
    } else if (categorySlug === 'all' && activeSubcat !== 'All') {
      if (p.homeTab !== activeSubcat) return false;
    }

    if (priceFilterActive) {
      if (p.priceEur < minPrice || p.priceEur > maxPrice) return false;
    }

    // Only apply strict tag filters when user customizes beyond initial Figma visual state
    if (!isDefaultAudioFigmaState) {
      if (selectedColor && !p.filterTags.colors.includes(selectedColor)) {
        return false;
      }
      const activeAnc = ['Adaptive ANC', 'Standard ANC', 'Transparency mode'].filter(
        (k) => checkedFilters[k]
      );
      if (activeAnc.length > 0 && !activeAnc.some((a) => p.filterTags.anc.includes(a))) {
        return false;
      }
      const activeConn = ['Bluetooth 5.4', 'LDAC / aptX HD', 'Multipoint', 'USB-C audio'].filter(
        (k) => checkedFilters[k]
      );
      if (activeConn.length > 0 && !activeConn.some((c) => p.filterTags.connectivity.includes(c))) {
        return false;
      }
      if (checkedFilters['50 hours +'] && p.filterTags.batteryHours < 50) return false;
      if (checkedFilters['30 hours +'] && p.filterTags.batteryHours < 30) return false;
      if (toggles.onSale && !p.wasPriceEur) return false;
    }

    return true;
  });

  if (sortBy === 'Price: Low to high') {
    items = [...items].sort((a, b) => a.priceEur - b.priceEur);
  } else if (sortBy === 'Price: High to low') {
    items = [...items].sort((a, b) => b.priceEur - a.priceEur);
  } else if (sortBy === 'Top rated') {
    items = [...items].sort((a, b) => parseFloat(b.score) - parseFloat(a.score));
  }

  // Append extra loaded pages if user clicked "Load more"
  const displayedItems: CatalogProduct[] = [...items];
  for (let i = 0; i < extraPagesLoaded; i++) {
    displayedItems.push(...CATALOG.slice(0, 4));
  }

  const toggleSection = (sec: string) => {
    setCollapsed((prev) => ({ ...prev, [sec]: !prev[sec] }));
  };

  const toggleCheckbox = (label: string) => {
    setCheckedFilters((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const clearAll = () => {
    setCheckedFilters({});
    setSelectedColor(null);
    setPriceFilterActive(false);
    setMinPrice(0);
    setMaxPrice(1500);
    setSearchFilterQuery('');
    setActiveSubcat(meta.subcats[0]);
    setToggles({ inStock: true, ships48h: true, onSale: false });
  };

  // Active chips list
  const chips: { key: string; label: string; onRemove: () => void }[] = [];
  if (searchFilterQuery) {
    chips.push({
      key: 'q',
      label: `Search: "${searchFilterQuery}"`,
      onRemove: () => setSearchFilterQuery(''),
    });
  }
  Object.entries(checkedFilters).forEach(([k, v]) => {
    if (v) {
      chips.push({
        key: k,
        label: k,
        onRemove: () => setCheckedFilters((p) => ({ ...p, [k]: false })),
      });
    }
  });
  if (selectedColor) {
    chips.push({
      key: 'color',
      label: selectedColor,
      onRemove: () => setSelectedColor(null),
    });
  }
  if (priceFilterActive || isDefaultAudioFigmaState) {
    chips.push({
      key: 'price',
      label: `${formatEur(minPrice, false)} to ${formatEur(maxPrice, false)}`,
      onRemove: () => {
        setPriceFilterActive(false);
        setMinPrice(0);
        setMaxPrice(1500);
      },
    });
  }
  if (toggles.onSale) {
    chips.push({
      key: 'sale',
      label: 'On sale',
      onRemove: () => setToggles((p) => ({ ...p, onSale: false })),
    });
  }

  const renderCheckboxRow = (label: string, count: string) => {
    const isChecked = !!checkedFilters[label];
    return (
      <button
        key={label}
        type="button"
        onClick={() => toggleCheckbox(label)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          width: '100%',
          textAlign: 'left',
        }}
      >
        <span
          style={{
            width: 20,
            height: 20,
            borderRadius: 6,
            background: isChecked ? 'var(--color-bg-inverse)' : 'var(--color-bg-surface)',
            border: isChecked ? 'none' : '1.5px solid var(--color-border-default)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {isChecked && <img src={asset("0da47.svg")} alt="" width={14} height={14} />}
        </span>
        <span className="t-body-m" style={{ flex: 1 }}>
          {label}
        </span>
        <span className="t-mono-spec" style={{ color: 'var(--color-text-tertiary)' }}>
          {count}
        </span>
      </button>
    );
  };

  const audioDefault8 = CATALOG.slice(0, 8);
  const shownCount = isDefaultAudioFigmaState
    ? 8
    : displayedItems.length;

  return (
    <div className="orbyt-page">
      <Header theme="Light" />

      {/* Title Section */}
      <section className="orbyt-container" style={{ padding: '40px 48px 32px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Breadcrumb */}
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
            <span className="t-body-s">{meta.title}</span>
          </div>

          {/* Heading row */}
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
              <h1 className="t-display-l">{meta.title}</h1>
              <span className="t-body-l" style={{ color: 'var(--color-text-secondary)' }}>
                {isDefaultAudioFigmaState ? `${meta.totalCount} products` : `${displayedItems.length} shown · ${meta.totalCount} total`}
              </span>
            </div>
            <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
              Prices in {region.currencyCode} for {region.country}, duties included.
            </p>
          </div>

          {/* Subcategory pills */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
            {meta.subcats.map((sub) => {
              const active = activeSubcat === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  className="t-label-m"
                  onClick={() => setActiveSubcat(sub)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 999,
                    background: active ? 'var(--color-bg-inverse)' : 'var(--color-bg-surface)',
                    color: active ? 'var(--color-text-inverse)' : 'var(--color-text-primary)',
                    border: active
                      ? '1px solid var(--color-bg-inverse)'
                      : '1px solid var(--color-border-default)',
                  }}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Body: Left Filters (280px) + Right Results */}
      <section className="orbyt-container" style={{ padding: '0 48px 120px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 40, width: '100%' }}>
          {/* Filters Sidebar */}
          <aside
            className="sticky-filters-scroll"
            style={{
              width: 280,
              flexShrink: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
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
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <img src={asset("2324d.svg")} alt="" width={18} height={18} />
                <span className="t-label-l">Filters</span>
              </div>
              <button
                type="button"
                className="t-label-s"
                onClick={clearAll}
                style={{ color: 'var(--color-text-secondary)', textDecoration: 'underline' }}
              >
                Clear all
              </button>
            </div>

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            {/* Price */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              <button
                type="button"
                onClick={() => toggleSection('price')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
              >
                <span className="t-label-m">Price</span>
                <img
                  src={asset("adf75.svg")}
                  alt=""
                  width={16}
                  height={16}
                  style={{
                    transform: collapsed.price ? 'rotate(-90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>

              {!collapsed.price && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <input
                      type="range"
                      min={0}
                      max={1300}
                      step={10}
                      value={maxPrice}
                      onChange={(e) => {
                        const val = Math.max(minPrice + 20, Number(e.target.value));
                        setMaxPrice(val);
                        setPriceFilterActive(true);
                      }}
                      style={{ width: '100%', accentColor: '#0E0F12', cursor: 'pointer' }}
                    />
                  </div>

                  <div style={{ display: 'flex', gap: 10, width: '100%' }}>
                    <label
                      style={{
                        flex: 1,
                        background: 'var(--color-bg-surface)',
                        border: '1px solid var(--color-border-default)',
                        borderRadius: 12,
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <span className="t-label-s" style={{ color: 'var(--color-text-secondary)' }}>
                        €
                      </span>
                      <input
                        type="number"
                        min={0}
                        max={maxPrice}
                        value={minPrice}
                        onChange={(e) => {
                          setMinPrice(Math.max(0, Number(e.target.value)));
                          setPriceFilterActive(true);
                        }}
                        className="t-label-m"
                        style={{ width: '100%' }}
                      />
                    </label>
                    <label
                      style={{
                        flex: 1,
                        background: 'var(--color-bg-surface)',
                        border: '1px solid var(--color-border-default)',
                        borderRadius: 12,
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      <span className="t-label-s" style={{ color: 'var(--color-text-secondary)' }}>
                        €
                      </span>
                      <input
                        type="number"
                        min={minPrice}
                        max={2000}
                        value={maxPrice}
                        onChange={(e) => {
                          setMaxPrice(Math.max(minPrice, Number(e.target.value)));
                          setPriceFilterActive(true);
                        }}
                        className="t-label-m"
                        style={{ width: '100%' }}
                      />
                    </label>
                  </div>
                </>
              )}
            </div>

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            {/* Color */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              <button
                type="button"
                onClick={() => toggleSection('color')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
              >
                <span className="t-label-m">Color</span>
                <img
                  src={asset("adf75.svg")}
                  alt=""
                  width={16}
                  height={16}
                  style={{
                    transform: collapsed.color ? 'rotate(-90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
              {!collapsed.color && (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  {[
                    {
                      name: 'Graphite',
                      src:
                        selectedColor === 'Graphite'
                          ? asset('6ecdd.svg')
                          : asset('a57eb.svg'),
                      disabled: false,
                    },
                    { name: 'Porcelain', src: asset('f934f.svg'), disabled: false },
                    { name: 'Signal', src: asset('c654b.svg'), disabled: false },
                    { name: 'Olive', src: asset('354a2.svg'), disabled: false },
                    { name: 'Sand', src: asset('eea70.svg'), disabled: true },
                  ].map((sw) => {
                    const isSel = selectedColor === sw.name;
                    return (
                      <button
                        key={sw.name}
                        type="button"
                        disabled={sw.disabled}
                        onClick={() =>
                          setSelectedColor((prev) => (prev === sw.name ? null : sw.name))
                        }
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 999,
                          outline:
                            isSel && sw.name !== 'Graphite'
                              ? '2px solid var(--color-border-strong)'
                              : 'none',
                          outlineOffset: -2,
                          cursor: sw.disabled ? 'not-allowed' : 'pointer',
                        }}
                        title={sw.disabled ? `${sw.name} (Sold out)` : sw.name}
                      >
                        <img src={sw.src} alt={sw.name} width={44} height={44} />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            {/* Noise cancelling */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              <button
                type="button"
                onClick={() => toggleSection('anc')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
              >
                <span className="t-label-m">Noise cancelling</span>
                <img
                  src={asset("adf75.svg")}
                  alt=""
                  width={16}
                  height={16}
                  style={{
                    transform: collapsed.anc ? 'rotate(-90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
              {!collapsed.anc && (
                <>
                  {renderCheckboxRow('Adaptive ANC', '18')}
                  {renderCheckboxRow('Standard ANC', '12')}
                  {renderCheckboxRow('Transparency mode', '31')}
                </>
              )}
            </div>

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            {/* Connectivity */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              <button
                type="button"
                onClick={() => toggleSection('conn')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
              >
                <span className="t-label-m">Connectivity</span>
                <img
                  src={asset("adf75.svg")}
                  alt=""
                  width={16}
                  height={16}
                  style={{
                    transform: collapsed.conn ? 'rotate(-90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
              {!collapsed.conn && (
                <>
                  {renderCheckboxRow('Bluetooth 5.4', '40')}
                  {renderCheckboxRow('LDAC / aptX HD', '14')}
                  {renderCheckboxRow('Multipoint', '27')}
                  {renderCheckboxRow('USB-C audio', '9')}
                </>
              )}
            </div>

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            {/* Battery life */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              <button
                type="button"
                onClick={() => toggleSection('bat')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
              >
                <span className="t-label-m">Battery life</span>
                <img
                  src={asset("adf75.svg")}
                  alt=""
                  width={16}
                  height={16}
                  style={{
                    transform: collapsed.bat ? 'rotate(-90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
              {!collapsed.bat && (
                <>
                  {renderCheckboxRow('30 hours +', '16')}
                  {renderCheckboxRow('50 hours +', '6')}
                </>
              )}
            </div>

            <div style={{ width: '100%', height: 1, background: 'var(--color-bg-subtle)' }} />

            {/* Availability */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, width: '100%' }}>
              <button
                type="button"
                onClick={() => toggleSection('avail')}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}
              >
                <span className="t-label-m">Availability</span>
                <img
                  src={asset("adf75.svg")}
                  alt=""
                  width={16}
                  height={16}
                  style={{
                    transform: collapsed.avail ? 'rotate(-90deg)' : 'rotate(0deg)',
                    transition: 'transform 0.15s ease',
                  }}
                />
              </button>
              {!collapsed.avail &&
                [
                  { key: 'inStock', label: 'In stock only' },
                  { key: 'ships48h', label: `Ships to ${region.country} in 48h` },
                  { key: 'onSale', label: 'On sale' },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => setToggles((prev) => ({ ...prev, [t.key]: !prev[t.key] }))}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <span className="t-body-m">{t.label}</span>
                    <img
                      src={toggles[t.key] ? asset('ddcb1.svg') : asset('aa332.svg')}
                      alt=""
                      width={40}
                      height={24}
                    />
                  </button>
                ))}
            </div>
          </aside>

          {/* Results Column */}
          <div
            style={{
              flex: '1 1 0',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 32,
            }}
          >
            {/* Toolbar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.onRemove}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '8px 10px 8px 14px',
                      borderRadius: 999,
                      background: 'var(--color-bg-subtle)',
                    }}
                  >
                    <span className="t-label-s">{chip.label}</span>
                    <img src={asset("55b33.svg")} alt="Remove" width={14} height={14} />
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0, position: 'relative' }}>
                <button
                  type="button"
                  onClick={() => setSortMenuOpen((o) => !o)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '10px 12px 10px 16px',
                    borderRadius: 999,
                    background: 'var(--color-bg-surface)',
                    border: '1px solid var(--color-border-default)',
                  }}
                >
                  <span className="t-label-m">Sort: {sortBy}</span>
                  <img src={asset("0b4ef.svg")} alt="" width={16} height={16} />
                </button>

                {sortMenuOpen && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 48,
                      left: 0,
                      width: 210,
                      borderRadius: 16,
                      background: 'var(--color-bg-surface)',
                      border: '1px solid var(--color-border-default)',
                      boxShadow: 'var(--elevation-2)',
                      padding: 6,
                      display: 'flex',
                      flexDirection: 'column',
                      zIndex: 40,
                    }}
                  >
                    {(
                      [
                        'Featured',
                        'Price: Low to high',
                        'Price: High to low',
                        'Top rated',
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className="t-label-m"
                        onClick={() => {
                          setSortBy(opt);
                          setSortMenuOpen(false);
                        }}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          textAlign: 'left',
                          background: sortBy === opt ? 'var(--color-bg-canvas)' : 'transparent',
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 2,
                    padding: 4,
                    borderRadius: 999,
                    background: 'var(--color-bg-subtle)',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setViewMode('grid')}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 999,
                      background: viewMode === 'grid' ? 'var(--color-bg-surface)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img src={asset("eedee.svg")} alt="" width={16} height={16} />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setViewMode('list')}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 999,
                      background: viewMode === 'list' ? 'var(--color-bg-surface)' : 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <img src={asset("b13ef.svg")} alt="" width={16} height={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Results */}
            {isDefaultAudioFigmaState ? (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, width: '100%' }}>
                  {audioDefault8.slice(0, 3).map((p) => (
                    <ProductCard key={p.slug} item={toCardData(p)} />
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, width: '100%' }}>
                  <ProductCard item={toCardData(audioDefault8[3])} />

                  {/* Promo tile (Node 14:890) */}
                  <div
                    onClick={() => navigate('/product/halo-one')}
                    style={{
                      borderRadius: 20,
                      background: 'var(--color-bg-inverse)',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      minHeight: 460,
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        left: -10,
                        bottom: 0,
                        width: 346,
                        height: 346,
                      }}
                    >
                      <img
                        src={asset("e85a7.png")}
                        alt="Halo One + Travel Kit"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        left: 28,
                        top: 32,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                      }}
                    >
                      <span className="t-mono-label" style={{ color: 'var(--color-text-brand)' }}>
                        BUNDLE AND SAVE
                      </span>
                      <div className="t-h2" style={{ color: 'var(--color-text-inverse)' }}>
                        <p>Halo One +</p>
                        <p>Travel Kit</p>
                      </div>
                      <p className="t-body-m" style={{ color: 'var(--color-text-tertiary)' }}>
                        Save 12% when you bundle.
                      </p>
                    </div>
                  </div>

                  <ProductCard item={toCardData(audioDefault8[4])} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 24, width: '100%' }}>
                  {audioDefault8.slice(5, 8).map((p) => (
                    <ProductCard key={p.slug} item={toCardData(p)} />
                  ))}
                </div>
              </>
            ) : displayedItems.length === 0 ? (
              <div
                style={{
                  background: 'var(--color-bg-surface)',
                  borderRadius: 24,
                  padding: '56px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 16,
                  width: '100%',
                }}
              >
                <h3 className="t-h3">No products match your active filters</h3>
                <p className="t-body-m" style={{ color: 'var(--color-text-secondary)' }}>
                  Try clearing one or more filters or broadening the price range.
                </p>
                <button type="button" className="btn btn-primary btn-m" onClick={clearAll}>
                  Reset all filters
                </button>
              </div>
            ) : viewMode === 'list' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
                {displayedItems.map((p, i) => (
                  <div
                    key={`${p.slug}-${i}`}
                    onClick={() => navigate(`/product/${p.slug}`)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 24,
                      padding: 20,
                      borderRadius: 24,
                      background: 'var(--color-bg-surface)',
                      cursor: 'pointer',
                    }}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      style={{
                        width: 160,
                        height: 160,
                        borderRadius: 16,
                        objectFit: 'cover',
                        background: 'var(--color-bg-subtle)',
                        flexShrink: 0,
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {p.badgeText && (
                        <div>
                          <Badge text={p.badgeText} tone={p.badgeTone || 'Brand'} />
                        </div>
                      )}
                      <h3 className="t-h4">{p.name}</h3>
                      <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                        {p.subtitle}
                      </p>
                      <p className="t-mono-spec" style={{ color: 'var(--color-text-secondary)' }}>
                        {p.spec}
                      </p>
                      <Rating score={p.score} count={p.reviewCount} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
                      <span className="t-price-l">{formatEur(p.priceEur, false)}</span>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-m"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCompare(p.slug, true);
                          }}
                        >
                          Compare
                        </button>
                        <button
                          type="button"
                          className="btn btn-primary btn-m"
                          onClick={(e) => {
                            e.stopPropagation();
                            addToCart(
                              {
                                id: `${p.slug}-list`,
                                productSlug: p.slug,
                                name: p.name,
                                variantBag: p.spec,
                                variantCompact: p.spec,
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
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 24,
                  width: '100%',
                }}
              >
                {displayedItems.map((p, idx) => (
                  <ProductCard key={`${p.slug}-${idx}`} item={toCardData(p)} />
                ))}
              </div>
            )}

            {/* Pagination */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 16,
                paddingTop: 24,
                width: '100%',
              }}
            >
              <p className="t-body-s" style={{ color: 'var(--color-text-secondary)' }}>
                Showing {Math.min(meta.totalCount, shownCount)} of {meta.totalCount}
              </p>
              <div
                style={{
                  width: 240,
                  height: 3,
                  borderRadius: 2,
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
                    height: 3,
                    width: Math.min(240, (shownCount / meta.totalCount) * 240),
                    background: 'var(--color-bg-inverse)',
                  }}
                />
              </div>
              {shownCount < meta.totalCount && (
                <button
                  type="button"
                  className="btn btn-outline btn-l"
                  onClick={() => setExtraPagesLoaded((c) => c + 1)}
                >
                  Load more
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
