import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type NavItemConfig } from '../data/pluangData';
import './HeroSection.css';

export function HeroSection() {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>('investment');
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavToggle = (item: NavItemConfig) => {
    if (!item.hasDropdown) {
      setOpenMenuId(null);
      return;
    }
    setOpenMenuId((prev) => (prev === item.id ? null : item.id));
  };

  return (
    <section className="hero-wrapper" id="top" aria-label="Pluang Hero">
      <div className="hero-stage">
        {/* Background radial purple glow (7:57) */}
        <div className="hero-ellipse-bg" aria-hidden="true">
          <div className="hero-ellipse-bg-inner">
            <img src="/assets/figma/ellipse-25.svg" alt="" />
          </div>
        </div>

        {/* Upper-right ascending graph motif (3:22) */}
        <div className="hero-graph" aria-hidden="true">
          <div className="hero-graph-inner">
            <img src="/assets/figma/graph.svg" alt="" />
          </div>
        </div>

        {/* Diagonal top-right purple light beams (3:27) */}
        <div className="hero-light-group" aria-hidden="true">
          <div className="hero-beam-1">
            <div className="hero-beam-inner">
              <img src="/assets/figma/light-beam-1.svg" alt="" />
            </div>
          </div>
          <div className="hero-beam-2">
            <div className="hero-beam-inner">
              <img src="/assets/figma/light-beam-1.svg" alt="" />
            </div>
          </div>
          <div className="hero-beam-3-wrap">
            <div className="hero-beam-3-rot">
              <div className="hero-beam-3-box">
                <div className="hero-beam-inner">
                  <img src="/assets/figma/light-beam-3.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
          <div className="hero-light-ellipse-wrap">
            <div className="hero-light-ellipse-rot">
              <div className="hero-light-ellipse-box">
                <div className="hero-light-ellipse-inner">
                  <img src="/assets/figma/light-ellipse.svg" alt="" />
                </div>
              </div>
            </div>
          </div>
          <div className="hero-aurora-curtain" />
        </div>

        {/* Top-right twinkling star particle cluster (3:49) */}
        <div className="hero-particle" aria-hidden="true">
          <div className="hero-particle-inner">
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-1" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-2" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-3" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-4" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-5" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-6" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-7" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-8" />
            <img src="/assets/figma/particle.svg" alt="" className="star-slice star-particle-9" />
          </div>
        </div>

        {/* Top Navigation Bar (5:31) */}
        <header className="hero-header" ref={navRef}>
          <nav className="hero-nav-row" aria-label="Main navigation">
            <div className="hero-nav-left">
              <a className="hero-logo-link" href="#top" aria-label="Pluang Home">
                <img src="/assets/figma/logo-pluang.png" alt="Pluang" />
              </a>

              <div className="hero-nav-links">
                {NAV_ITEMS.map((item) => {
                  const isOpen = openMenuId === item.id;
                  const isWide = (item.groups?.length ?? 0) > 1;
                  return (
                    <div className="hero-nav-item-wrap" key={item.id}>
                      {item.hasDropdown ? (
                        <button
                          type="button"
                          className="hero-nav-trigger"
                          aria-expanded={isOpen}
                          onClick={() => handleNavToggle(item)}
                        >
                          <span>{item.label}</span>
                          <span className="hero-nav-chevron" aria-hidden="true">
                            <img src="/assets/figma/chevron-down.svg" alt="" />
                          </span>
                        </button>
                      ) : (
                        <a className="hero-nav-trigger" href={item.href}>
                          {item.label}
                        </a>
                      )}

                      {item.hasDropdown && isOpen && item.groups && (
                        <div className={`hero-dropdown ${isWide ? 'hero-dropdown-wide' : ''}`}>
                          {item.groups.map((group, idx) => (
                            <div className="hero-dropdown-group" key={group.heading ?? idx}>
                              {group.heading && (
                                <p className="hero-dropdown-heading">{group.heading}</p>
                              )}
                              <div className="hero-dropdown-list">
                                {group.items.map((link) => (
                                  <a
                                    key={link.label}
                                    href={link.href}
                                    target={link.href.startsWith('http') ? '_blank' : undefined}
                                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                                    className="hero-dropdown-link"
                                    onClick={() => setOpenMenuId(null)}
                                  >
                                    <span className="hero-dropdown-title-row">
                                      <span>{link.label}</span>
                                      {link.badge && (
                                        <span className="hero-dropdown-badge">{link.badge}</span>
                                      )}
                                    </span>
                                    {link.description && (
                                      <span className="hero-dropdown-desc">{link.description}</span>
                                    )}
                                  </a>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <a href="#pluang-plus" className="hero-pluang-plus-btn hero-desktop-plus">
              Pluang+
            </a>

            <div className="hero-mobile-actions">
              <a href="#pluang-plus" className="hero-pluang-plus-btn">
                Pluang+
              </a>
              <button
                type="button"
                className="hero-mobile-menu-btn"
                aria-label="Open menu"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu size={20} />
              </button>
            </div>
          </nav>
        </header>

        {/* Center Hero Typography + CTA (5:32) */}
        <div className="hero-copy-block">
          <h1 className="hero-headline">
            <span className="hero-headline-regular">Multi-Asset</span>
            <br />
            <span className="hero-headline-bold">Trading </span>
            <span className="hero-headline-regular">and </span>
            <span className="hero-headline-bold">Investing</span>
            <span className="hero-headline-regular"> App</span>
          </h1>

          <p className="hero-subtitle">
            Buy, trade, and hold US Stocks, Crypto, Mutual Funds, and Gold.
          </p>

          <a
            href="https://trade.pluang.com/login"
            target="_blank"
            rel="noreferrer"
            className="hero-cta-btn"
          >
            Go To Pluang Trade
          </a>
        </div>

        {/* Preview Stage: Sparkles, Purple Glow Aura, and Trading Terminal (6:56, 6:46, 5:34) */}
        <div className="hero-preview-stage">
          <div className="hero-sparkles-above" aria-hidden="true">
            <div className="hero-sparkles-above-inner">
              <img src="/assets/figma/sparkles-dots.svg" alt="" className="star-slice star-above-1" />
              <img src="/assets/figma/sparkles-dots.svg" alt="" className="star-slice star-above-2" />
              <img src="/assets/figma/sparkles-dots.svg" alt="" className="star-slice star-above-3" />
              <img src="/assets/figma/sparkles-dots.svg" alt="" className="star-slice star-above-4" />
              <img src="/assets/figma/sparkles-dots.svg" alt="" className="star-slice star-above-5" />
              <img src="/assets/figma/sparkles-dots.svg" alt="" className="star-slice star-above-6" />
              <img src="/assets/figma/sparkles-dots.svg" alt="" className="star-slice star-above-7" />
            </div>
          </div>

          <div className="hero-preview-glow-inner" aria-hidden="true">
            <div className="hero-preview-glow-inner-pad">
              <img src="/assets/figma/glow-inner.svg" alt="" />
            </div>
          </div>
          <div className="hero-preview-glow-outer" aria-hidden="true">
            <div className="hero-preview-glow-outer-pad">
              <img src="/assets/figma/glow-outer.svg" alt="" />
            </div>
          </div>
          <div className="hero-border-bloom" aria-hidden="true" />

          <div className="hero-preview-frame">
            <div className="hero-border-top-sweep" aria-hidden="true" />
            <div className="hero-preview-inner">
              <img
                src="/assets/figma/hero-platform.png"
                alt="Pluang Web Trading Platform showing BTC-IDR chart and order panel"
              />
              <div className="hero-preview-tint" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-nav-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div className="mobile-nav-header">
            <a href="#top" className="hero-logo-link" onClick={() => setMobileMenuOpen(false)}>
              <img src="/assets/figma/logo-pluang.png" alt="Pluang" />
            </a>
            <button
              type="button"
              className="hero-mobile-menu-btn"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div className="mobile-nav-list">
            {NAV_ITEMS.map((item) => {
              const isExpanded = mobileExpandedId === item.id;
              return (
                <div className="mobile-nav-item" key={item.id}>
                  {item.hasDropdown ? (
                    <>
                      <button
                        type="button"
                        className="mobile-nav-item-btn"
                        onClick={() => setMobileExpandedId(isExpanded ? null : item.id)}
                      >
                        <span>{item.label}</span>
                        <span>{isExpanded ? '−' : '+'}</span>
                      </button>
                      {isExpanded && item.groups && (
                        <div className="mobile-nav-sublinks">
                          {item.groups.flatMap((g) => g.items).map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              target={sub.href.startsWith('http') ? '_blank' : undefined}
                              rel={sub.href.startsWith('http') ? 'noreferrer' : undefined}
                              className="mobile-nav-sublink"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="mobile-nav-item-btn"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              );
            })}
          </div>

          <a
            href="https://trade.pluang.com/login"
            target="_blank"
            rel="noreferrer"
            className="hero-cta-btn"
            style={{ width: '100%', textAlign: 'center' }}
          >
            Go To Pluang Trade
          </a>
        </div>
      )}
    </section>
  );
}
