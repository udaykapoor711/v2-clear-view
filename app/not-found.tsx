import type { Metadata } from "next";
import { Shell } from "@/components/Site";
import { business, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
};

const destinations = [
  { href: "/", title: "Home", text: "Start from the top and see what we do." },
  { href: "/services", title: "Services", text: "Windows, pressure washing, glass restoration and more." },
  { href: "/about", title: "About", text: "Our story since 1988 and the people you'll meet." },
  { href: "/contact", title: "Contact", text: "Phone lines for Georgia and South Carolina." },
];

export default function NotFound() {
  const [sc, ga] = business.phones;
  return (
    <Shell current="">
      <section className="nf">
        <div className="container nf__grid">
          <div className="nf__pane" aria-hidden="true">
            <span className="nf__code">404</span>
            <span className="nf__smudge" />
            <span className="nf__blade" />
          </div>

          <div className="nf__copy">
            <p className="eyebrow">Error 404</p>
            <h1 className="page-title">
              This page got a little <span className="hl">smudged.</span>
            </h1>
            <p className="page-hero__lede">
              We couldn&apos;t find the page you were looking for. It may have moved when we refreshed the site, or
              the link may be mistyped. Everything else is sparkling clean.
            </p>
            <div className="btn-row">
              <a className="btn btn--accent btn--lg" href="/">
                Back to home
              </a>
              <a className="btn btn--ghost btn--lg" href="/contact">
                Contact us
              </a>
            </div>
            <p className="nf__call">
              Rather talk to someone? Call <a href={`tel:${ga.tel}`}>{ga.display}</a> (GA) or{" "}
              <a href={`tel:${sc.tel}`}>{sc.display}</a> (SC).
            </p>
          </div>
        </div>
      </section>

      <section className="section section--mist nf__more">
        <div className="container">
          <h2 className="nf__title">Where would you like to go?</h2>
          <ul className="nf__links">
            {destinations.map((d) => (
              <li key={d.href}>
                <a href={d.href}>
                  <strong>{d.title}</strong>
                  <span>{d.text}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="nf__services">
            Popular services:{" "}
            {services.map((s, i) => (
              <span key={s.slug}>
                <a href={`/services#${s.slug}`}>{s.name}</a>
                {i < services.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
        </div>
      </section>
    </Shell>
  );
}
