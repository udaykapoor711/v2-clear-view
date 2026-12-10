import Image from "next/image";
import { CtaBand, Faq, SectionHead, Shell, Stars, Ticks } from "@/components/Site";
import { areas, business, faqs, packages, process, rating, reviews, services, stats } from "@/lib/site";

export default function HomePage() {
  const [windows, pressure, glass, gutters, roof] = services;
  const [sc, ga] = business.phones;

  return (
    <Shell current="/">
      {/* Hero */}
      <section className="hero">
        <div className="container">
        <div className="hero__frame">
          <Image
            src="/images/hero-glass-room.jpg"
            alt="Bright room with floor-to-ceiling windows looking out on a green lawn and blue sky"
            fill
            priority
            quality={90}
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <span className="hero__frost" aria-hidden="true" />
          <span className="hero__edge" aria-hidden="true" />
          <div className="hero__content">
            <p className="hero__rating">
              <Stars value={rating.average} />
              {rating.average} from {rating.count} local reviews
            </p>
            <h1 className="display">
              See the coast <span className="hl">clearly.</span>
            </h1>
            <p className="hero__lede">
              Savannah&apos;s and Hilton Head&apos;s oldest window and pressure cleaning company. Polite technicians,
              top-quality work, and Southern gallantry that&apos;s alive and well.
            </p>
            <div className="btn-row">
              <a className="btn btn--accent btn--lg" href="/contact">
                Get a quote
              </a>
              <a className="btn btn--ghost btn--lg" href="/services">
                Our services
              </a>
            </div>
            <p className="hero__area">Savannah, Hilton Head &amp; the surrounding areas</p>
          </div>
          <div className="hero__tag">
            <strong>Package discounts</strong>
            Ask about pressure washing packages.
          </div>
        </div>
        </div>
      </section>

      {/* Proof bar */}
      <div className="proof">
        <div className="container">
          <ul className="proof__bar" aria-label="Why Clearview">
            <li className="proof__item">
              <strong>Since 1988</strong>
              <span>Locally owned &amp; operated</span>
            </li>
            <li className="proof__item">
              <strong>GlassRenu certified</strong>
              <span>Scratch &amp; stain restoration</span>
            </li>
            <li className="proof__item">
              <strong>Homes &amp; businesses</strong>
              <span>Storefronts to large properties</span>
            </li>
            <li className="proof__item">
              <strong>GA &amp; SC</strong>
              <span>A local line for each state</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Services bento */}
      <section className="section" id="services">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title={
              <>
                Five services. <span className="hl">One trusted team.</span>
              </>
            }
            lede="From the smallest storefront to the largest residential and commercial properties in our area, we take care of the glass and the exterior around it."
          />
          <div className="bento">
            {[windows, pressure].map((s, i) => (
              <a key={s.slug} className={`svc-card svc-card--lg ${i === 0 ? "b-7" : "b-5"} reveal`} href={`/services#${s.slug}`}>
                <div className="svc-card__media">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 680px) 100vw, 58vw" />
                  {i === 0 && <span className="badge svc-card__badge">Our bread and butter</span>}
                </div>
                <div className="svc-card__body">
                  <h3>{s.name}</h3>
                  <p>{s.lede}</p>
                  <Ticks items={s.points} cols={2} />
                  <span className="text-link">More on {s.name.toLowerCase()}</span>
                </div>
              </a>
            ))}
            {[glass, gutters, roof].map((s) => (
              <a key={s.slug} className="svc-card b-4 reveal" href={`/services#${s.slug}`}>
                <div className="svc-card__media svc-card__media--short">
                  <Image src={s.image.src} alt={s.image.alt} fill sizes="(max-width: 680px) 100vw, 33vw" />
                </div>
                <div className="svc-card__body">
                  <h3>{s.name}</h3>
                  <p>{s.lede}</p>
                  <span className="text-link">Learn more</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Packages (upsell) */}
      <section className="section section--mist" id="packages">
        <div className="container">
          <SectionHead
            center
            eyebrow="Bundle & save"
            title={
              <>
                Book together. <span className="hl">Pay less.</span>
              </>
            }
            lede="Pair your window cleaning with pressure washing or seasonal exterior work in one visit and we'll take a little off the total."
          />
          <div className="plans">
            {packages.map((p) => (
              <article key={p.name} className={`plan reveal${p.badge ? " plan--featured" : ""}`}>
                <div className="plan__top">
                  <h3>{p.name}</h3>
                  {p.badge && <span className="badge">{p.badge}</span>}
                </div>
                <p className="plan__blurb">{p.blurb}</p>
                <p className="plan__save">
                  {p.save ?? "Quoted"}
                  <small>{p.save ? "on the bundle" : "per property"}</small>
                </p>
                <Ticks items={p.includes} />
                <a className={`btn ${p.badge ? "btn--accent" : "btn--ink"}`} href="/contact">
                  {p.cta}
                </a>
              </article>
            ))}
          </div>
          <p className="plans__note">Every property is different. Your exact quote depends on size, access and the services you choose.</p>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container split">
          <div className="split__media reveal">
            <Image src="/images/oak-avenue.jpg" alt="Avenue of live oaks draped in Spanish moss" fill sizes="(max-width: 900px) 100vw, 50vw" />
            <blockquote className="quote-card">
              &ldquo;Serve every customer in a style of which a mother would be proud.&rdquo;
              <cite>The founding belief of Robert Mayo, 1988</cite>
            </blockquote>
          </div>
          <div>
            <SectionHead
              eyebrow="Our story"
              title={
                <>
                  Manners are part of <span className="hl">the job.</span>
                </>
              }
              lede="Since 1988, Clearview has hired technicians and office staff who share the same values: chivalry, honesty and respect. Owner Clarissa Knight carries those traditions on with a true hometown experience."
            />
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label} className="stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <div className="btn-row">
              <a className="btn btn--ink" href="/about">
                Meet the team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--deep">
        <div className="container">
          <SectionHead
            onDeep
            eyebrow="How it works"
            title={
              <>
                Clean glass in <span className="hl">four easy steps.</span>
              </>
            }
          />
          <ol className="steps">
            {process.map((s) => (
              <li key={s.step} className="step reveal">
                <span className="step__num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="btn-row">
            <a className="btn btn--accent" href={`tel:${ga.tel}`}>
              Georgia {ga.display}
            </a>
            <a className="btn btn--on-deep" href={`tel:${sc.tel}`}>
              South Carolina {sc.display}
            </a>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section">
        <div className="container reviews">
          <div className="rating-card">
            <p className="eyebrow">Reviews</p>
            <p className="rating-card__score">{rating.average}</p>
            <Stars value={rating.average} size={22} />
            <p className="rating-card__count">Average from {rating.count} local reviews</p>
            <ul className="bars" aria-label="Rating breakdown">
              {rating.distribution.map((d) => (
                <li key={d.stars}>
                  <span>{d.stars}★</span>
                  <span className="bars__track">
                    <span className="bars__fill" style={{ width: `${d.pct}%` }} />
                  </span>
                  <span>{d.pct}%</span>
                </li>
              ))}
            </ul>
            <a className="btn btn--ink btn--block" href="/contact">
              Join them
            </a>
          </div>
          <div>
            <h2 className="section-title">
              Neighbours who <span className="hl">see the difference.</span>
            </h2>
            <p className="section-lede" style={{ marginBottom: 32 }}>
              Homeowners and business owners across the Lowcountry on what it&apos;s like to work with Clearview.
            </p>
            <div className="review-track" tabIndex={0} aria-label="Customer reviews, scroll sideways for more">
              {reviews.map((r, i) => (
                <figure key={r.name} className={`review${i === 0 ? " review--lead" : ""}`}>
                  <Stars />
                  <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption>
                    <span className="review__name">{r.name}</span>
                    <span className="review__meta">
                      {r.place} · {r.service}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="swipe-hint">Scroll sideways for more reviews</p>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="section section--mist">
        <div className="container">
          <SectionHead
            eyebrow="Service area"
            title={
              <>
                Two states. <span className="hl">One local team.</span>
              </>
            }
            lede="We serve Savannah, Hilton Head and the surrounding areas. Call the line for your side of the river."
          />
          <div className="areas">
            {[
              { title: "Georgia", phone: ga, list: areas.georgia },
              { title: "South Carolina", phone: sc, list: areas.southCarolina },
            ].map((a) => (
              <div key={a.title} className="area-card reveal">
                <div className="area-card__head">
                  <h3>{a.title}</h3>
                  <a className="area-card__phone" href={`tel:${a.phone.tel}`}>
                    {a.phone.display}
                  </a>
                </div>
                <ul className="chips">
                  {a.list.map((x, i) => (
                    <li key={x} className={i === 0 ? "chip--strong" : undefined}>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="area-note">
              Not sure if you&apos;re in our area? Give us a call. If you&apos;re nearby, we&apos;ll do our best to help.
            </p>
          </div>
        </div>
      </section>

      <Faq items={faqs.slice(0, 5)} />
      <CtaBand />
    </Shell>
  );
}
