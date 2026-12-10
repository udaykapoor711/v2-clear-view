import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHero, SectionHead, Shell } from "@/components/Site";
import { stats, team, timeline } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us: Since 1988",
  description:
    "Founded in 1988, Clearview Coastal is Savannah's and Hilton Head's oldest window and pressure cleaning company, built on chivalry, honesty and respect.",
};

export default function AboutPage() {
  return (
    <Shell current="/about">
      <PageHero
        eyebrow="About Clearview"
        title={
          <>
            Southern gallantry, <span className="hl">since 1988.</span>
          </>
        }
        lede="Clearview Coastal is Savannah's and Hilton Head's oldest window and pressure cleaning company. We've built our name one courteous visit at a time."
        image={{ src: "/images/oak-avenue.jpg", alt: "Avenue of live oaks draped in Spanish moss" }}
      />

      <section className="section section--mist">
        <div className="container">
          <SectionHead
            eyebrow="Our history"
            title={
              <>
                Three decades, <span className="hl">one set of values.</span>
              </>
            }
          />
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.year} className="reveal">
                <span className="timeline__year">{t.year}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <SectionHead
              eyebrow="Where it started"
              title={
                <>
                  Raised to be <span className="hl">respectful.</span>
                </>
              }
            />
            <div className="prose">
              <p>
                Robert Mayo founded Clearview in 1988. Raised by a mother who insisted on manners, he believed a service
                company should treat every customer in a style of which she would be proud.
              </p>
              <p>
                That meant addressing people with respect, and practising chivalry, honesty and respect on every job. He
                hired technicians and office staff who shared those values.
              </p>
              <p>
                Clarissa Knight joined as CFO in 2005 and purchased the business in July 2008. She has continued those
                traditions ever since, giving every customer a hometown experience.
              </p>
            </div>
            <div className="stats">
              {stats.slice(0, 2).map((s) => (
                <div key={s.label} className="stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="split__media reveal">
            <Image src="/images/clearview-bucket.jpg" alt="Clearview branded bucket with a squeegee and window scrubbers" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead
            eyebrow="The team"
            title={
              <>
                The people <span className="hl">you&apos;ll meet.</span>
              </>
            }
            lede="A small, local team. When you call, you'll talk to someone who knows your area and your property."
          />
          <div className="team">
            {team.map((m) => (
              <figure key={m.name} className="member reveal">
                <div className="member__photo">
                  <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="(max-width: 900px) 100vw, 33vw" />
                </div>
                <figcaption className="member__body">
                  <span className="member__role">{m.role}</span>
                  <h3>{m.name}</h3>
                  <p className="member__note">{m.note}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Experience the Clearview difference." />
    </Shell>
  );
}
