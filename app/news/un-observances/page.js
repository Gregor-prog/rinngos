import Link from 'next/link';
import { connection } from 'next/server';
import { getUnObservancesEdition, unCalendarUrl, unObservancesPath } from '@/lib/un-observances';
import styles from './observances.module.css';

export const metadata = {
  title: 'Weekly UN Observances | RINNGOS',
  description: 'United Nations observances each week, with practical ways civil society in Rivers State can take part.',
  alternates: { canonical: unObservancesPath },
};

const fullDate = new Intl.DateTimeFormat('en-NG', { dateStyle: 'long', timeZone: 'UTC' });
const dayMonth = new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'long', timeZone: 'UTC' });

export default async function UnObservancesPage() {
  await connection();
  const { start, end, thisWeek, upcoming } = getUnObservancesEdition();

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link href="/news">News &amp; Rimpact</Link> / UN Observances</div>
          <h1>Weekly UN Observances</h1>
          <p>Selected United Nations observances and ways civil society in Rivers State can take part.</p>
        </div>
      </section>

      <div className={`container ${styles.edition}`}>
        <section aria-labelledby="current-edition">
          <div className={styles.editionHeader}>
            <h2 id="current-edition">{fullDate.formatRange(start, end)}</h2>
            <p>Updated every Tuesday at 8:00 a.m. Lagos time.</p>
          </div>
          {thisWeek.length > 0 ? (
            <ul className={styles.observanceList}>
              {thisWeek.map(({ date, title, note, source, related }) => (
                <li key={title}>
                  <article className={styles.observance}>
                    <time dateTime={date}>{dayMonth.format(new Date(date))}</time>
                    <h3>{title}</h3>
                    <p>{note}</p>
                    <div className={styles.links}>
                      <a href={source}>Official source<span className="sr-only"> for {title}</span></a>
                      {related ? <Link href={related.href}>{related.label}</Link> : null}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          ) : <p className="notice">There are no selected observances this week. See the upcoming dates or browse the full UN calendar.</p>}
        </section>

        <aside className={styles.upcoming} aria-labelledby="upcoming-observances">
          <h2 id="upcoming-observances">Coming up</h2>
          <ul className={styles.upcomingList}>
            {upcoming.map(({ date, title, source }) => (
              <li key={title}>
                <time dateTime={date}>{dayMonth.format(new Date(date))}</time>
                <a href={source}>{title}</a>
              </li>
            ))}
          </ul>
          <a className={styles.calendarLink} href={unCalendarUrl}>View the full UN calendar <span aria-hidden="true">→</span></a>
        </aside>
      </div>
    </main>
  );
}
