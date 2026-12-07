import Image from 'next/image';
import Link from 'next/link';
import { activismCampaign } from '@/lib/activism-campaign';
import { posters } from './posters';
import styles from './campaign.module.css';

const launchPoster = posters[0];
const description = 'Explore 16 daily messages and practical actions from the RINNGOS 2026 campaign to end violence against women and girls.';
const dateFormat = new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'long', timeZone: 'UTC' });

export const metadata = {
  title: `${activismCampaign.title} 2026 | RINNGOS`,
  description,
  alternates: { canonical: activismCampaign.href },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    siteName: 'RINNGOS',
    url: activismCampaign.href,
    title: `${activismCampaign.title} 2026`,
    description,
    images: [{ url: launchPoster.src, width: launchPoster.size, height: launchPoster.size, alt: 'RINNGOS 2026 campaign launch poster' }],
  },
};

export default function ActivismCampaignPage() {
  return (
    <main className={styles.campaign}>
      <section className={styles.hero} aria-labelledby="campaign-title">
        <div className={`container ${styles.heroInner}`}>
          <div>
            <Link href="/news" className={styles.backLink}><span aria-hidden="true">← </span>News &amp; Rimpact</Link>
            <p className={styles.dates}>{activismCampaign.dates}</p>
            <h1 id="campaign-title">
              16 Days of Activism <span>Against Gender-Based Violence</span>
            </h1>
            <p className={styles.intro}>
              Everyone has a role in making homes, schools, workplaces and public spaces safer. Explore one message and one practical action for each day of the RINNGOS campaign.
            </p>
            <a href="#daily-posters" className={`btn ${styles.browse}`}>
              Browse the 16 posters <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className={styles.heroArt}>
            <Image src={launchPoster.src} width={launchPoster.size} height={launchPoster.size} alt="" loading="eager" sizes="(max-width: 540px) calc(200vw - 80px), 850px" />
          </div>
        </div>
      </section>

      <section className={`container ${styles.gallery}`} aria-labelledby="daily-posters">
        <h2 id="daily-posters" tabIndex={-1}>Daily posters</h2>
        <nav className={styles.dayNav} aria-label="Jump to a campaign day">
          <ol>
            {posters.map(({ id, day, theme }) => (
              <li key={id}>
                <a href={`#${id}`} aria-label={`Day ${day}, ${theme}`}>{day}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.grid}>
          {posters.map(({ id, day, date, theme, title, message, action, illustration, size, src }) => (
            <article key={id} id={id} className={styles.posterCard} aria-labelledby={`${id}-title`} tabIndex={-1}>
              <Image
                src={src}
                alt={`Illustration: ${illustration}.`}
                width={size}
                height={size}
                sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 980px) calc((100vw - 64px) / 2), (max-width: 1240px) calc((100vw - 88px) / 3), 384px"
                className={styles.poster}
              />
              <div className={styles.posterBody}>
                <p className={styles.day}>Day {day} <span aria-hidden="true">·</span> <time dateTime={date}>{dateFormat.format(new Date(date))}</time></p>
                <p className={styles.theme}>{theme}</p>
                <h3 id={`${id}-title`}>{title}</h3>
                <p>{message}</p>
                <p className={styles.action}><strong>Take action</strong>{action}</p>
                <a href={src} className={styles.posterLink}>View full-size poster<span className="sr-only"> for Day {day}</span> <span aria-hidden="true">↗</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
