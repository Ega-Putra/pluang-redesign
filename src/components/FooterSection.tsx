import { useState, type FormEvent } from 'react';
import { FOOTER_COLUMNS } from '../data/pluangData';
import './PluangSections.css';

const SOCIAL_LINKS = [
  { label: 'IG', name: 'Instagram', href: 'https://www.instagram.com/pluang_id/' },
  { label: 'TT', name: 'Tiktok', href: 'https://www.tiktok.com/@pluang_id/' },
  { label: 'X', name: 'Twitter', href: 'https://twitter.com/pluang_id' },
  { label: 'YT', name: 'Youtube', href: 'https://www.youtube.com/channel/UCpjlE1ViXGf_3WyNYpophrw' },
  { label: 'IN', name: 'Linkedin', href: 'https://www.linkedin.com/company/pluang/' },
  { label: 'FB', name: 'Facebook', href: 'https://www.facebook.com/pluang.id/' },
];

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <section className="seo-summary-section">
        <div className="pluang-container">
          <h2 className="seo-title">
            Invest &amp; Trade with #1 Award-Winning Investment Super App
          </h2>
          <p className="seo-paragraph">
            Pluang is a multi-asset trading and investing super app in one platform. Available on
            iOS, Android, and web (desktop), you can trade Indonesian stocks (IDX/IHSG), US &amp;
            global stocks, crypto, crypto futures, US stock options, mutual funds, gold, and silver
            with real-time TradingView charts.
          </p>
          <p className="seo-paragraph">
            You can learn trading, complete digital KYC, top up your balance, and download Pluang on
            iOS, Android, or web. Try it first with a demo account, convert your USD balance to buy
            US stocks, then start day trading or long-term investing to match your style.
          </p>
          <p className="seo-paragraph">
            Pluang is safe and trusted, licensed by OJK &amp; Bappebti. Enjoy pro features like
            advanced charts and fast order execution for both trading and long-term investing, all in
            one complete, reliable multi-asset app in Indonesia.
          </p>
        </div>
      </section>

      <footer className="pluang-footer">
        <div className="pluang-container">
          <div className="footer-top-bar">
            <a href="#top" aria-label="Pluang">
              <img
                src="/assets/figma/logo-pluang.png"
                alt="Pluang"
                className="footer-brand-logo"
              />
            </a>
            <div className="footer-socials">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-link"
                  aria-label={s.name}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-columns" aria-label="Asset List">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h4 className="footer-col-title">{col.heading}</h4>
                <ul className="footer-col-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="footer-download-newsletter">
            <div className="footer-stores">
              <div className="footer-store-box">
                <strong>4.8 ★</strong>
                <span>126.7K reviews on Play Store</span>
                <a href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank" rel="noreferrer">
                  <img src="/assets/pluang/googlePlayBadge.webp" alt="Get it on Google Play" />
                </a>
              </div>
              <div className="footer-store-box">
                <strong>4.6 ★</strong>
                <span>13.3K reviews on App Store</span>
                <a href="https://go.onelink.me/jTjO/PluangxWeb" target="_blank" rel="noreferrer">
                  <img src="/assets/pluang/appStoreBadge.webp" alt="Download on the App Store" />
                </a>
              </div>
              <div className="footer-qr-box">
                <img src="/assets/pluang/qrcode.webp" alt="QR code to download the Pluang app" />
                <span>Scan QR code to download Pluang in Android and iOS.</span>
              </div>
            </div>

            <div className="footer-newsletter">
              <h4>Subscribe to our newsletter</h4>
              <form className="footer-newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  aria-label="Your email address"
                  className="footer-newsletter-input"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                />
                <button type="submit" className="footer-newsletter-btn">
                  Subscribe
                </button>
              </form>
              {subscribed && (
                <p className="footer-newsletter-status">
                  Subscribed! Check your inbox for weekly market insights.
                </p>
              )}
            </div>
          </div>

          <div className="footer-legal-links">
            <div className="footer-legal-nav">
              <a href="https://pluang.com/en/tnc/bsc-terms" target="_blank" rel="noreferrer">
                Terms &amp; Conditions
              </a>
              <a href="https://pluang.com/en/tnc/privacy-policy" target="_blank" rel="noreferrer">
                Privacy Policy
              </a>
              <a href="#safety">License and Safety</a>
            </div>
            <div className="footer-az-list">
              <span>Asset List</span>
              {ALPHABET.map((letter) => (
                <span key={letter}>
                  <a
                    href={`https://pluang.com/en/explore/search?query=${letter}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {letter}
                  </a>
                  {' |'}
                </span>
              ))}
            </div>
          </div>

          <div className="footer-disclaimers">
            <p>
              Pluang is a financial application managed and developed by PT Bumi Santosa Cemerlang,
              with a mission to provide wider access to various asset classes through easy, secure,
              and affordable micro-investment products for Indonesians.
            </p>
            <ul>
              <li>
                US Stocks, ETFs, and Options are facilitated by PT PG Berjangka as a Derivatives
                Broker which is licensed and supervised by the Financial Services Authority of
                Indonesia (OJK) for financial derivative products with underlying securities.
                Transactions are recorded on the Jakarta Futures Exchange (JFX) and the Indonesian
                Futures Clearing House (KBI).
              </li>
              <li>
                Indonesian Stocks (by PT Sarana Santosa Sejati as a Level-II Institutional Security
                Brokers Marketing Partner, in collaboration with PT Pluang Maju Sekuritas as a
                Securities Company) are licensed and supervised by the Financial Services Authority
                of Indonesia (OJK).
              </li>
              <li>
                Crypto Assets and Digital Financial Asset Derivatives (Crypto Futures) are
                facilitated by PT Bumi Santosa Cemerlang which is licensed and supervised by the
                Financial Services Authority of Indonesia (OJK). Transactions are recorded by
                Central Finansial X (CFX) and are guaranteed by Kliring Komoditi Indonesia (KKI).
              </li>
              <li>
                Mutual Funds are facilitated by PT Sarana Santosa Sejati as a Mutual Fund
                Securities Selling Agent (APERD) which is licensed and supervised by the Financial
                Services Authority of Indonesia (OJK).
              </li>
              <li>
                Gold is facilitated by PT Pluang Emas Sejahtera as a Digital Gold Market Maker,
                which is licensed and supervised by the Commodity Futures Trading Regulatory Agency
                (Bappebti). All Gold is stored by PT ICDX Logistik Berikat (ILB) in collaboration
                with PT Brinks Solutions Indonesia (Brink’s), recorded by the Indonesia Commodity
                &amp; Derivatives Exchange (ICDX), and is guaranteed by the Indonesian Clearing House
                (ICH).
              </li>
            </ul>
            <p>
              All investments involve risks and the possibility of a loss in investment value. Past
              performance is not indicative of future results. All investment decisions are the
              personal responsibility of each user.
            </p>
            <p>
              The Plaza Office Tower 15th Floor Unit 15B-C, Jl. MH Thamrin Kav 28-30, Gondangdia,
              Menteng, Central Jakarta, DKI Jakarta, 10350
            </p>
            <p>© 2026 Pluang. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
