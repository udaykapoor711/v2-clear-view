import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, Faq, PageHero, SectionHead, Shell, Ticks } from "@/components/Site";
import { business, faqs, packages, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services: Window Cleaning, Pressure Washing & Glass Restoration",
  description:
    "Window cleaning, standard and low-pressure washing, GlassRenu-certified glass restoration, gutter cleaning and roof debris removal in Savannah and Hilton Head.",
};

export default function ServicesPage() {
  return (
    <Shell current="/services">
      <PageHero
        eyebrow="Our services"
        title={
          <>
            Everything your glass <span className="hl">and exterior</span> need.
          </>
        }
        lede="Five services for homes, storefronts and commercial properties across Savannah, Hilton Head and the surrounding areas. Book one, or bundle a few and save."
        image={{ src: "/images/pressure-washing.jpg", alt: "Technician in rubber boots pressure washing a concrete path" }}
      >
        <nav className="jump" aria-label="Jump to a service">
          {services.map((s) => (
            <a key={s.slug} href={`#${s.slug}`}>
              {s.name}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {services.map((s, i) => (
            <article key={s.slug} id={s.slug} className="svc-row">
              <div className="svc-row__media reveal">
                <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <div className="svc-row__copy">
                <span className="svc-row__num">0{i + 1}</span>
                <h2>{s.name}</h2>
                <p className="svc-row__lede">{s.lede}</p>
                <p>{s.body}</p>
                <Ticks items={s.points} cols={2} />
                <div className="btn-row">
                  <a className="btn btn--ink" href="/contact">
                    Ask about {s.name.toLowerCase()}
                  </a>
                  {s.slug === "glass-restoration" && (
                    <a className="btn btn--ghost" href={business.glassRenuUrl} target="_blank" rel="noopener">
                      About GlassRenu
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--deep">
        <div className="container">
          <SectionHead
            onDeep
            center
            eyebrow="Package discounts"
            title={
              <>
                More done in one visit. <span className="hl">Less on the bill.</span>
              </>
            }
            lede="Most customers pair services. Ask about a package when you call."
          />
          <div className="deep-cards">
            {packages.map((p) => (
              <div key={p.name} className="deep-card reveal">
                <div className="plan__top">
                  <h3>{p.name}</h3>
                  {p.save && <span className="badge">{p.save}</span>}
                </div>
                <p>{p.includes.join(" · ")}</p>
              </div>
            ))}
          </div>
          <div className="btn-row" style={{ justifyContent: "center" }}>
            <a className="btn btn--accent" href="/contact">
              Ask about a package
            </a>
          </div>
        </div>
      </section>

      <Faq items={faqs.filter((_, i) => [1, 2, 3, 4].includes(i))} />
      <CtaBand title="Not sure which service you need?" text="Describe what you're seeing and we'll point you to the right service, or the right package." />
    </Shell>
  );
}
