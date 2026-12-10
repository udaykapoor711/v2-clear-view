import type { Metadata } from "next";
import { Faq, PageHero, SectionHead, Shell } from "@/components/Site";
import { areas, business, faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Call Clearview Coastal on 912.351.9960 (Georgia) or 843.785.4975 (South Carolina), email info@clearviewcoastal.com, or pay your bill online.",
};

export default function ContactPage() {
  const [sc, ga] = business.phones;
  return (
    <Shell current="/contact">
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s get your glass <span className="hl">gleaming.</span>
          </>
        }
        lede="Call the line for your state and we'll talk through your windows, glass or exterior, including any package discounts."
        image={{ src: "/images/storefront-cleaning.jpg", alt: "Window cleaner washing the glass of a shop front" }}
      >
        <div className="btn-row">
          <a className="btn btn--accent btn--lg" href={`tel:${ga.tel}`}>
            GA {ga.display}
          </a>
          <a className="btn btn--ink btn--lg" href={`tel:${sc.tel}`}>
            SC {sc.display}
          </a>
        </div>
      </PageHero>

      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Get in touch" title={<>Pick the easiest <span className="hl">way to reach us.</span></>} />
          <div className="contact-grid">
            <a className="contact-card reveal" href={`tel:${ga.tel}`}>
              <span className="contact-card__label">Georgia · Savannah area</span>
              <span className="contact-card__value">{ga.display}</span>
              <span className="contact-card__hint">Tap to call our Georgia line.</span>
            </a>
            <a className="contact-card reveal" href={`tel:${sc.tel}`}>
              <span className="contact-card__label">South Carolina · Hilton Head area</span>
              <span className="contact-card__value">{sc.display}</span>
              <span className="contact-card__hint">Tap to call our South Carolina line.</span>
            </a>
            <a className="contact-card contact-card--accent reveal" href={`mailto:${business.email}`}>
              <span className="contact-card__label">Email</span>
              <span className="contact-card__value">{business.email}</span>
              <span className="contact-card__hint">Tell us about your property and the services you&apos;re interested in.</span>
            </a>
            <div className="contact-card reveal">
              <span className="contact-card__label">Mailing address</span>
              <address className="contact-card__value" style={{ fontStyle: "normal" }}>
                {business.mailing[0]}, {business.mailing[1]}
              </address>
              <span className="contact-card__hint">Mail only. Our technicians come to you.</span>
            </div>
            <div className="contact-card contact-card--deep contact-card--wide reveal">
              <div>
                <span className="contact-card__label">Existing customers</span>
                <span className="contact-card__value">Pay your bill online</span>
                <span className="contact-card__hint">Secure card payment. We accept Visa, Mastercard, Discover and American Express.</span>
              </div>
              <a className="btn btn--accent" href={business.paymentUrl} target="_blank" rel="noopener">
                Pay your bill
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Where we work" title={<>Savannah, Hilton Head <span className="hl">&amp; nearby.</span></>} />
          <div className="areas">
            {[
              { title: "Georgia", phone: ga, list: areas.georgia },
              { title: "South Carolina", phone: sc, list: areas.southCarolina },
            ].map((a) => (
              <div key={a.title} className="area-card">
                <div className="area-card__head">
                  <h3>{a.title}</h3>
                  <a className="area-card__phone" href={`tel:${a.phone.tel}`}>
                    {a.phone.display}
                  </a>
                </div>
                <ul className="chips">
                  {a.list.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqs} aside={false} />
    </Shell>
  );
}
