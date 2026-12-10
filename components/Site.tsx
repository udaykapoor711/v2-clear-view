import Image from "next/image";
import { business, nav, faqs as allFaqs } from "@/lib/site";
import { Icon } from "./Icon";

/* Plain <a> links on purpose: every page is a full document load (no SPA). */

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <a href="/" className={`logo logo--${tone}`} aria-label={`${business.name} home`}>
      <svg className="logo__mark" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="12" className="logo__tile" />
        <rect x="10" y="9" width="20" height="22" rx="2.5" className="logo__pane" />
        <path d="M20 9v22M10 20h20" className="logo__pane" />
        <path d="M7 29.5L33 23" className="logo__blade" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">Clearview</span>
        <span className="logo__sub">Coastal</span>
      </span>
    </a>
  );
}

export function Header({ current }: { current: string }) {
  const [sc, ga] = business.phones;
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />
        <nav aria-label="Main" className="site-nav">
          {nav.map((item) => (
            <a key={item.href} href={item.href} aria-current={item.href === current ? "page" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="site-header__actions">
          <a className="header-phone" href={`tel:${ga.tel}`}>
            <span className="header-phone__label">GA</span> {ga.display}
          </a>
          <a className="header-phone" href={`tel:${sc.tel}`}>
            <span className="header-phone__label">SC</span> {sc.display}
          </a>
          <a className="btn btn--accent btn--sm header-cta" href="/contact">
            Get a quote
          </a>
          <details className="mobile-menu">
            <summary aria-label="Open menu">
              <Icon name="menu" className="mobile-menu__open" />
              <Icon name="close" className="mobile-menu__close" />
            </summary>
            <div className="mobile-menu__panel">
              <nav aria-label="Mobile">
                {nav.map((item) => (
                  <a key={item.href} href={item.href} aria-current={item.href === current ? "page" : undefined}>
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="mobile-menu__phones">
                {business.phones.map((p) => (
                  <a key={p.tel} className="btn btn--ghost btn--block" href={`tel:${p.tel}`}>
                    Call {p.short} · {p.display}
                  </a>
                ))}
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Logo tone="light" />
            <p>{business.tagline}</p>
            <a className="footer-social" href={business.facebookUrl} rel="noopener" target="_blank">
              Follow us on Facebook
            </a>
          </div>
          <div>
            <h2 className="site-footer__title">Explore</h2>
            <ul className="site-footer__list">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="site-footer__title">Contact</h2>
            <ul className="site-footer__list">
              {business.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`}>
                    {p.display} <span className="muted-on-deep">· {p.state}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${business.email}`}>{business.email}</a>
              </li>
              <li className="muted-on-deep">
                {business.mailing[0]}, {business.mailing[1]}
              </li>
            </ul>
          </div>
          <div className="pay-card">
            <h2 className="site-footer__title">Existing customers</h2>
            <p className="muted-on-deep">Pay your invoice securely online.</p>
            <a className="btn btn--accent btn--block" href={business.paymentUrl} rel="noopener" target="_blank">
              Pay your bill
            </a>
            <ul className="card-brands" aria-label="Accepted cards">
              <li>Visa</li>
              <li>Mastercard</li>
              <li>Discover</li>
              <li>Amex</li>
            </ul>
          </div>
        </div>
        <div className="site-footer__base">
          <p>© 2026 {business.name}. All rights reserved.</p>
          <p>Savannah, GA · Hilton Head Island, SC</p>
        </div>
      </div>
    </footer>
  );
}

export function MobileCallBar() {
  return (
    <div className="call-bar" aria-label="Call us">
      {business.phones.map((p) => (
        <a key={p.tel} href={`tel:${p.tel}`}>
          <span>
            Call {p.short}
            <small>{p.display}</small>
          </span>
        </a>
      ))}
    </div>
  );
}

export function Shell({ current, children }: { current: string; children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header current={current} />
      <main id="main">{children}</main>
      <Footer />
      <MobileCallBar />
    </>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  center,
  onDeep,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  center?: boolean;
  onDeep?: boolean;
}) {
  return (
    <div className={`section-head${center ? " section-head--center" : ""}${onDeep ? " section-head--deep" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  );
}

export function Stars({ value = 5, size = 18 }: { value?: number; size?: number }) {
  return (
    <span className="stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" size={size} className={i < Math.round(value) ? "stars__on" : "stars__off"} />
      ))}
    </span>
  );
}

export function Ticks({ items, cols }: { items: readonly string[]; cols?: 2 }) {
  return (
    <ul className={`ticks${cols === 2 ? " ticks--2" : ""}`}>
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede: React.ReactNode;
  image: { src: string; alt: string };
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-title">{title}</h1>
          <p className="page-hero__lede">{lede}</p>
          {children}
        </div>
        <div className="page-hero__media">
          <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 860px) 100vw, 46vw" />
          <span className="glass-wipe" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Clear glass is one phone call away.", text }: { title?: string; text?: string }) {
  return (
    <section className="cta-band">
      <div className="container">
        <div className="cta-band__frame">
          <Image src="/images/white-house.jpg" alt="" fill sizes="(max-width: 1280px) 100vw, 1280px" />
          <div className="cta-band__card">
            <h2 className="section-title">{title}</h2>
            <p className="section-lede">
              {text ??
                "Tell us about your windows, glass or exterior and we'll talk you through the options, including package discounts."}
            </p>
            <div className="btn-row">
              <a className="btn btn--accent" href="/contact">
                Get a quote
              </a>
              <a className="btn btn--ghost" href={`tel:${business.phones[1].tel}`}>
                Call {business.phones[1].display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items = allFaqs, aside = true }: { items?: typeof allFaqs; aside?: boolean }) {
  return (
    <section className="section">
      <div className={`container faq${aside ? "" : " faq--solo"}`}>
        <div>
          <SectionHead eyebrow="FAQ" title="Questions, answered." />
          <div className="faq__list">
            {items.map((f) => (
              <details key={f.q} className="faq__item">
                <summary>
                  {f.q}
                  <span className="faq__toggle" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
        {aside && (
          <aside className="help-card">
            <div className="help-card__avatars" aria-hidden="true">
              <Image src="/images/team-christina.jpg" alt="" width={56} height={56} />
              <Image src="/images/team-john.jpg" alt="" width={56} height={56} />
            </div>
            <h3>Still wondering?</h3>
            <p>Christina in the office is happy to answer anything we haven&apos;t covered here.</p>
            <div className="help-card__actions">
              {business.phones.map((p) => (
                <a key={p.tel} className="btn btn--ink btn--block" href={`tel:${p.tel}`}>
                  {p.state} · {p.display}
                </a>
              ))}
              <a className="btn btn--ghost btn--block" href={`mailto:${business.email}`}>
                Email us
              </a>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
