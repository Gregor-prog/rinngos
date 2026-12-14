import Image from 'next/image';
import Link from 'next/link';
import ActivismCampaignFeature from '@/components/ActivismCampaignFeature';
import { stepDownTraining } from '@/lib/announcements';
import { eventDate } from '@/lib/events';
import { riversRinngosMou } from '@/lib/rivers-rinngos-mou';
import { rimpactSpecialEdition } from '@/lib/step-down-publications';
import { unObservancesPath } from '@/lib/un-observances';
import styles from './announcements.module.css';

export const metadata = { alternates: { canonical: '/news' },
  title: 'News & Rimpact | RINNGOS',
  description: 'Rimpact newsletter edition, civil-society updates, leadership news and sector developments in Rivers State.'
};

export default function NewsPage() {
  const { title, date, location, registrationUrl } = stepDownTraining;

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Home</Link> / News & Rimpact
          </div>
          <span className="eyebrow" style={{ color: '#168a44' }}>
            Media & Updates
          </span>
          <h1>Rimpact — News & Sector Dialogue</h1>
          <p>
            Stories, official releases, policy updates and highlights from the Rivers Network of NGOs.
          </p>
        </div>
      </section>

      <div className="container">
        <ActivismCampaignFeature />
        <aside className={`card ${styles.article} ${styles.observances}`} aria-labelledby="un-observances-heading">
          <h2 id="un-observances-heading">Weekly UN Observances</h2>
          <p>See upcoming UN observances and ways to take part in Rivers State.</p>
          <Link href={unObservancesPath} className="btn btn-green">Read the weekly update <span aria-hidden="true">→</span></Link>
        </aside>
      </div>

      <section className="section alt" aria-labelledby="in-the-news">
        <div className="container">
          <h2 id="in-the-news">RINNGOS in the News</h2>
          <div className={`grid-2 ${styles.grid}`}>
            <article className={`card ${styles.article} ${styles.featured}`}>
              <h3>{riversRinngosMou.title}</h3>
              <p><time dateTime={riversRinngosMou.date}>{riversRinngosMou.dateLabel}</time></p>
              <p>{riversRinngosMou.summary}</p>
              <div className={styles.actions}>
                <Link href={riversRinngosMou.href} className="btn btn-green">Read the story <span aria-hidden="true">→</span></Link>
                <Link href={`${riversRinngosMou.href}#media-coverage`}>See media coverage</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="press-releases">
        <div className="container">
          <h2 id="press-releases">Press releases</h2>
          <p>No RINNGOS press releases are posted here yet. <Link href="/contact">Contact the Secretariat for a statement</Link>.</p>
        </div>
      </section>

      <section className="section alt" aria-labelledby="announcements">
        <div className="container">
          <h2 id="announcements">Latest Announcements</h2>
          <div className={`grid-2 ${styles.grid}`}>
            <article className={`card ${styles.article}`} id="cso-self-regulation-step-down-training">
              <h3>{title}</h3>
              <p><time dateTime={date}>{eventDate(date)}</time> · {location}</p>
              <p>If the Secretariat has asked your organisation to submit its details for the Port Harcourt training, please complete the data form.</p>
              <div className={styles.actions}>
                <a href={registrationUrl} className="btn btn-green">Open the training data form</a>
                <Link href="/contact">Contact the Secretariat</Link>
              </div>
              <p>The Google Form lists 4 December 2026. The latest RINNGOS flyer gives 8 December 2026 at 8:30 a.m. WAT.</p>
              <Image
                src="/assets/img/cso-step-down-training-2026.jpg"
                alt="Official training flyer with an illustration of civil society colleagues planning together"
                width={1280}
                height={896}
                sizes="(max-width: 760px) 100vw, 50vw"
                className={styles.poster}
              />
              <p>The RINNGOS Self-Regulation Committee scheduled this in-person training for member organisations in collaboration with the Rivers State Ministry of Social Welfare and Rehabilitation.</p>
              <p><strong>Theme</strong> — Capacity Strengthening for Development Planning and Sustainability</p>
              <p><strong>Special guest</strong> — Permanent Secretary, Rivers State Ministry of Social Welfare and Rehabilitation</p>
              <Link href={riversRinngosMou.href}>Read the training recap and MoU coverage</Link>
              <a href="/assets/img/cso-step-down-training-2026-portrait.jpg">View the portrait flyer</a>
            </article>

            <article className={`card ${styles.article}`} id="international-volunteer-day">
              <h3>International Volunteer Day</h3>
              <p><time dateTime="2026-12-05">5 December 2026</time></p>
              <Image
                src="/assets/img/international-volunteer-day-2026.jpg"
                alt="Three volunteers working together to pack supplies"
                width={887}
                height={443}
                sizes="(max-width: 760px) 100vw, 50vw"
                className={styles.poster}
              />
              <p>Thank you to the volunteers who give their time and skills to strengthen communities across Rivers State.</p>
              <Link href="/volunteers">Volunteer with RINNGOS</Link>
            </article>
          </div>
        </div>
      </section>

      <section id="rimpact" className="section">
        <div className="container">
          <h2>Rimpact publications</h2>
          <article className={`card ${styles.edition}`} id="rimpact-december-2026">
            <Image
              src="/assets/img/rimpact-december-2026-cover.jpg"
              alt="RIMPACT special edition cover featuring a group photograph from the Port Harcourt training"
              width={602}
              height={850}
              sizes="(max-width: 520px) 128px, 152px"
              className={styles.cover}
            />
            <div className={styles.editionBody}>
              <p>Volume 4, Issue 12</p>
              <h3>{rimpactSpecialEdition.title}</h3>
              <p>Workshop proceedings, the Ministry partnership, the Port Harcourt Declaration, and the proposed 2027 training programme.</p>
              <a href={rimpactSpecialEdition.href} className="btn btn-green">{rimpactSpecialEdition.linkLabel}</a>
            </div>
          </article>
          <p className="notice">The planned Rimpact articles below are awaiting verified content, issue dates and approved files.</p>
          <div className="grid-2">
            <article className="card news-card">
              <div className="news-thumb">Rimpact Conference</div>
              <div>
                <span className="badge">Planned publication</span>
                <h3 style={{ margin: '8px 0', color: '#083b75' }}>
                  RINNGOS 90-Day Implementation Agenda & Self-Regulation Drive
                </h3>
                <p>
                  A planned publication covering NGO harmonisation, capacity building and a coordinated policy advocacy roadmap.
                </p>
              </div>
            </article>

            <article className="card news-card">
              <div className="news-thumb">Community Plans</div>
              <div>
                <span className="badge">Planned publication</span>
                <h3 style={{ margin: '8px 0', color: '#083b75' }}>
                  Participatory Community Development Planning
                </h3>
                <p>
                  A planned learning brief on grassroots priority setting, community project design and local government partnerships.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
