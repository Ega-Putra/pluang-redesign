import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  ANYTIME_CARDS,
  AWARD_LOGOS,
  INVEST_PRODUCTS,
  JOURNEY_FEATURES,
  LATEST_UPDATES,
  MARKET_ASSETS,
  PLUANG_PLUS_BENEFITS,
  REGULATORY_LOGOS,
  SAFETY_PILLARS,
  SAVE_SPEND_PRODUCTS,
  TESTIMONIALS,
  type AssetTicker,
  type TimeframeKey,
} from '../data/pluangData';
import './PluangSections.css';

const TIMEFRAMES: TimeframeKey[] = ['24H', '1W', '1M', '3M', 'YTD', '1Y', '5Y'];

export function RegulatoryMarquee() {
  const repeated = [...REGULATORY_LOGOS, ...REGULATORY_LOGOS];
  return (
    <section className="reg-strip" aria-label="Regulatory Supervision">
      <div className="pluang-container">
        <p className="reg-caption">
          Pluang group is licensed and supervised by OJK, Bappebti, and/or Bank Indonesia.
        </p>
        <div className="reg-marquee">
          <div className="reg-track">
            {repeated.map((logo, idx) => (
              <img
                key={`${logo.name}-${idx}`}
                src={logo.src}
                alt={logo.alt}
                className="reg-logo"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function InvestBeyondSection() {
  const [activeTab, setActiveTab] = useState<'invest' | 'save'>('invest');
  const cards = activeTab === 'invest' ? INVEST_PRODUCTS : SAVE_SPEND_PRODUCTS;

  return (
    <section className="invest-section" id="invest-beyond">
      <div className="pluang-container">
        <div className="invest-header">
          <h2 className="section-heading-serif">
            Built for investing
            <br />
            and beyond.
          </h2>
        </div>

        <div className="invest-layout">
          <div className="invest-tabs" role="tablist" aria-label="Product categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'invest'}
              className={`invest-tab-btn ${activeTab === 'invest' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('invest')}
            >
              Invest
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'save'}
              className={`invest-tab-btn ${activeTab === 'save' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('save')}
            >
              Save &amp; Spend
            </button>
          </div>

          <div className="invest-grid">
            {cards.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noreferrer' : undefined}
                className="invest-card"
              >
                <div className="invest-card-media">
                  <img src={card.image} alt={card.title} />
                </div>
                <div className="invest-card-body">
                  <div className="invest-card-top">
                    <h3 className="invest-card-title">{card.title}</h3>
                    {card.badge && <span className="invest-card-badge">{card.badge}</span>}
                  </div>
                  <div className="invest-card-desc-row">
                    <p className="invest-card-desc">{card.description}</p>
                    <span className="circle-arrow-chip" aria-hidden="true">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AssetsChartSection() {
  const [selectedTicker, setSelectedTicker] = useState<AssetTicker>('BTC');
  const [timeframe, setTimeframe] = useState<TimeframeKey>('24H');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const asset = useMemo(
    () => MARKET_ASSETS.find((item) => item.ticker === selectedTicker) ?? MARKET_ASSETS[0],
    [selectedTicker],
  );
  const currentSeries = asset.series[timeframe];

  const chartGeometry = useMemo(() => {
    const width = 920;
    const height = 250;
    const padX = 12;
    const padY = 18;
    const pts = currentSeries.points;
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const range = max - min || 1;

    const coords = pts.map((value, idx) => {
      const x = padX + (idx / (pts.length - 1)) * (width - padX * 2);
      const y = height - padY - ((value - min) / range) * (height - padY * 2);
      return { x, y, value };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height} L ${coords[0].x.toFixed(1)} ${height} Z`;

    return { width, height, coords, linePath, areaPath };
  }, [currentSeries]);

  const activePoint =
    hoverIdx !== null ? chartGeometry.coords[hoverIdx] : chartGeometry.coords[chartGeometry.coords.length - 1];

  return (
    <section className="assets-chart-section" id="assets">
      <div className="pluang-container">
        <div className="assets-top-row">
          <h2 className="section-heading-serif">
            2,000+ Investment Assets
            <br />
            at Your Fingertips
          </h2>

          <div className="asset-pills" role="tablist" aria-label="Featured assets">
            {MARKET_ASSETS.map((item) => (
              <button
                key={item.ticker}
                type="button"
                role="tab"
                aria-selected={selectedTicker === item.ticker}
                className={`asset-pill-btn ${selectedTicker === item.ticker ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedTicker(item.ticker);
                  setHoverIdx(null);
                }}
              >
                <img src={item.icon} alt={item.name} />
                <span>{item.ticker}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="chart-panel">
          <div className="chart-meta-row">
            <div>
              <p className="chart-pair-label">{asset.pairLabel}</p>
              <div className="chart-price-line">
                <span className="chart-price-val">{currentSeries.price}</span>
                <span className="chart-change-badge">{currentSeries.change}</span>
              </div>
            </div>
            <a
              href={asset.href}
              target="_blank"
              rel="noreferrer"
              className="circle-arrow-chip"
              aria-label={`Go to ${asset.name}`}
            >
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="chart-svg-wrap">
            {hoverIdx !== null && (
              <div className="chart-tooltip">
                {asset.ticker} ({timeframe}) · Point {hoverIdx + 1}: {activePoint.value.toLocaleString()}
              </div>
            )}
            <svg
              viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
              className="chart-svg"
              preserveAspectRatio="none"
              onMouseLeave={() => setHoverIdx(null)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                const idx = Math.round(ratio * (chartGeometry.coords.length - 1));
                setHoverIdx(idx);
              }}
            >
              <defs>
                <linearGradient id="pluangChartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.28" />
                  <stop offset="70%" stopColor="#b46dfe" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[0.25, 0.5, 0.75].map((tick) => (
                <line
                  key={tick}
                  x1={0}
                  y1={chartGeometry.height * tick}
                  x2={chartGeometry.width}
                  y2={chartGeometry.height * tick}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="4 4"
                />
              ))}

              <path d={chartGeometry.areaPath} fill="url(#pluangChartFill)" />
              <path
                d={chartGeometry.linePath}
                fill="none"
                stroke="#22c55e"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              {hoverIdx !== null && (
                <line
                  x1={activePoint.x}
                  y1={0}
                  x2={activePoint.x}
                  y2={chartGeometry.height}
                  stroke="rgba(180, 109, 254, 0.55)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
              )}
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="5"
                fill="#22c55e"
                stroke="#ffffff"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="chart-timeframes" role="group" aria-label="Chart timeframe">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                type="button"
                className={`timeframe-btn ${timeframe === tf ? 'is-active' : ''}`}
                onClick={() => setTimeframe(tf)}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div className="assets-cta-center">
          <a
            href="https://pluang.com/en/explore"
            target="_blank"
            rel="noreferrer"
            className="pill-cta-light"
          >
            Explore Other Assets
          </a>
        </div>
      </div>
    </section>
  );
}

export function FeaturesJourneySection() {
  const [activeId, setActiveId] = useState(JOURNEY_FEATURES[0].id);
  const activeFeature =
    JOURNEY_FEATURES.find((f) => f.id === activeId) ?? JOURNEY_FEATURES[0];

  return (
    <section className="features-section" id="features">
      <div className="pluang-container">
        <div className="features-header">
          <h2 className="section-heading-serif">
            Complete Features to Support Your
            <br />
            Investment Journey
          </h2>
        </div>

        <div className="features-grid">
          <div className="features-phone-stage">
            <img
              src={activeFeature.image}
              alt={activeFeature.title}
              className="features-phone-img"
            />
            <span className="features-active-chip">{activeFeature.metricBadge}</span>
          </div>

          <div className="features-list">
            {JOURNEY_FEATURES.map((feat) => {
              const isActive = feat.id === activeId;
              return (
                <div
                  key={feat.id}
                  className={`feature-row-card ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveId(feat.id)}
                >
                  <button
                    type="button"
                    className="feature-row-trigger"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(feat.id)}
                  >
                    <h3 className="feature-row-title">{feat.title}</h3>
                    <p className="feature-row-desc">{feat.description}</p>
                  </button>
                  <a
                    href={feat.href}
                    target="_blank"
                    rel="noreferrer"
                    className="feature-row-link"
                    aria-label={`Learn more about ${feat.title}`}
                  >
                    <ArrowRight size={18} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AnytimeSection() {
  return (
    <section className="anytime-section" id="platforms">
      <div className="pluang-container">
        <div className="anytime-header">
          <h2 className="section-heading-serif">
            Trade on the go.
            <br />
            Anywhere, anytime
          </h2>
        </div>

        <div className="anytime-bento">
          {ANYTIME_CARDS.map((card) => (
            <a
              key={card.eyebrow}
              href={card.href}
              target="_blank"
              rel="noreferrer"
              className="anytime-card"
            >
              <div className="anytime-card-top">
                <div className="invest-card-top">
                  <span className="anytime-eyebrow">{card.eyebrow}</span>
                  <span className="circle-arrow-chip" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </div>
                <p className="anytime-desc">{card.description}</p>
              </div>
              <img src={card.image} alt="" className="anytime-card-img" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PluangPlusSection() {
  return (
    <section className="pluang-plus-section" id="pluang-plus">
      <div className="pluang-container">
        <div className="pluang-plus-grid">
          <div>
            <img
              src="/assets/pluang/pluangPlusLogo.webp"
              alt="Pluang+ logo"
              className="pluang-plus-logo"
            />
            <h2 className="section-heading-serif">
              Experience priority services
              <br />
              and exclusive benefits
            </h2>
            <p className="pluang-plus-copy">
              Become a Pluang+ member with an investment value of Rp100,000,000 to enjoy elite
              perks.
            </p>
          </div>

          <div className="pluang-plus-card">
            <p className="pluang-plus-card-label">Your benefits include:</p>
            <ul className="checklist-items">
              {PLUANG_PLUS_BENEFITS.map((perk) => (
                <li key={perk} className="checklist-item">
                  <CheckCircle2 size={18} className="checklist-icon" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://pluang.com/en/pluang-plus"
              target="_blank"
              rel="noreferrer"
              className="pill-cta-light"
              style={{ width: '100%' }}
            >
              Learn about Pluang+
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeesAndSafetySections() {
  return (
    <>
      <section className="fees-section" id="fees">
        <div className="pluang-container">
          <h2 className="section-heading-serif">
            Transparent and
            <br />
            competitive fees
          </h2>
          <p className="fees-subtitle">
            No hidden costs. New users enjoy 0% transaction fees.
          </p>
          <a
            href="https://pluang.com/en/biaya"
            target="_blank"
            rel="noreferrer"
            className="fees-link"
          >
            <span>Learn more</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <section className="safety-section" id="safety">
        <div className="pluang-container">
          <div className="safety-top">
            <h2 className="section-heading-serif">
              Licensed.
              <br />
              Segregated. Safeguarded.
            </h2>
            <img
              src="/assets/pluang/shiledSecurity.webp"
              alt="Pluang ISO security shield"
              className="safety-shield"
            />
          </div>

          <div className="safety-pillars">
            {SAFETY_PILLARS.map((pillar) => (
              <div className="safety-pillar" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="safety-cta-wrap">
            <a
              href="https://pluang.com/en/keamanan"
              target="_blank"
              rel="noreferrer"
              className="pill-cta-light"
            >
              Learn About Our Safety
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function UpdatesAndTrustSections() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollUpdates = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  const repeatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];
  const repeatedAwards = [...AWARD_LOGOS, ...AWARD_LOGOS];

  return (
    <>
      <section className="updates-section" id="updates">
        <div className="pluang-container">
          <div className="updates-header">
            <h2 className="section-heading-serif">Discover our latest updates</h2>
            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                aria-label="Previous updates"
                onClick={() => scrollUpdates(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="carousel-btn"
                aria-label="Next updates"
                onClick={() => scrollUpdates(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="updates-track" ref={trackRef}>
            {LATEST_UPDATES.map((item) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="update-card"
              >
                <img src={item.image} alt="" className="update-card-img" />
                <div className="update-card-body">
                  <h3 className="update-card-title">{item.title}</h3>
                  <p className="update-card-desc">{item.description}</p>
                  <div className="update-card-footer">
                    <span>{item.cta}</span>
                    <img src="/assets/pluang/arrowRightNeon.webp" alt="" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="pluang-container">
          <div className="testimonials-top">
            <h2 className="section-heading-serif">Trusted by 13+ million investors</h2>
            <div className="store-ratings">
              <div className="rating-badge">
                <span className="rating-score">4.8</span>
                <span className="rating-stars" aria-hidden="true">★★★★★</span>
                <span className="rating-store-label">GOOGLE PLAY</span>
              </div>
              <div className="rating-badge">
                <span className="rating-score">4.6</span>
                <span className="rating-stars" aria-hidden="true">★★★★★</span>
                <span className="rating-store-label">APP STORE</span>
              </div>
            </div>
          </div>

          <div className="testimonials-marquee">
            <div className="testimonials-track">
              {repeatedTestimonials.map((item, idx) => (
                <article className="testimonial-card" key={`${item.author}-${idx}`}>
                  <p className="testimonial-quote">{item.quote}</p>
                  <span className="testimonial-author">{item.author}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="awards-section">
        <div className="pluang-container">
          <div className="awards-block">
            <h2 className="awards-subheading">Awards and Media</h2>
            <div className="awards-marquee">
              <div className="awards-track">
                {repeatedAwards.map((src, idx) => (
                  <img
                    key={`award-${idx}`}
                    src={src}
                    alt="Media award received by Pluang"
                  />
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="awards-subheading">Partners</h2>
            <div className="partners-row">
              <img src="/assets/pluang/partnersPluang1.webp" alt="Gojek logo" />
              <img src="/assets/pluang/partnersPluang2.webp" alt="Dana logo" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function BottomSuperAppCta() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section className="superapp-cta-section">
        <div className="pluang-container">
          <div className="superapp-cta-grid">
            <img
              src="/assets/pluang/watchlistPhone.webp"
              alt="Pluang watchlist mobile app preview"
              className="superapp-phone"
            />
            <div>
              <h2 className="section-heading-serif">
                Invest and Trade with
                <br />
                Indonesia&apos;s Financial Super App
              </h2>
              <ul className="checklist-items superapp-cta-list">
                <li className="checklist-item">
                  <CheckCircle2 size={18} className="checklist-icon" />
                  <span>Start from Rp10,000 — 2,000+ assets across stocks, commodities, and crypto</span>
                </li>
                <li className="checklist-item">
                  <CheckCircle2 size={18} className="checklist-icon" />
                  <span>Comprehensive features and trading tools</span>
                </li>
                <li className="checklist-item">
                  <CheckCircle2 size={18} className="checklist-icon" />
                  <span>Licensed and regulated by OJK, Bappebti, and Bank Indonesia</span>
                </li>
              </ul>

              <button
                type="button"
                className="pill-cta-lime"
                onClick={() => setModalOpen(true)}
              >
                <span>Download App</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {modalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Download Pluang App"
          onClick={() => setModalOpen(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setModalOpen(false)}
            >
              <X size={18} />
            </button>
            <h3 style={{ margin: '0 0 8px', fontSize: '20px' }}>Download the Pluang App</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#a1a1aa' }}>
              Scan the QR code below to install Pluang on Android or iOS.
            </p>
            <img
              src="/assets/pluang/qrcode.webp"
              alt="QR code to download the Pluang app"
              className="modal-qr"
            />
            <div className="modal-badges">
              <a href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank" rel="noreferrer">
                <img src="/assets/pluang/googlePlayBadge.webp" alt="Get it on Google Play" />
              </a>
              <a href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank" rel="noreferrer">
                <img src="/assets/pluang/appStoreBadge.webp" alt="Download on the App Store" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
