import Image from 'next/image';
import Link from 'next/link';
import { stepDownTraining } from '@/lib/announcements';
import { riversRinngosMou as story } from '@/lib/rivers-rinngos-mou';
import { portHarcourtDeclaration, rimpactSpecialEdition } from '@/lib/step-down-publications';
import styles from './story.module.css';
import { trainingPhotos } from './training-photos';

const coverage = [
  { name: 'Rivers State Ministry of Information and Communications', href: 'https://moic.rv.gov.ng/rsg-partners-rinngos-to-strengthen-ngos-others/' },
  { name: 'National Point Newspapers', href: 'https://nationalpointdaily.com/rivers-govt-rinngos-sign-mou-to-strengthen-ngos/' },
  { name: 'Kristina Reports', href: 'https://kristinareports.com/rivers-moves-to-regulate-strengthen-ngos-as-ministry-rinngos-sign-mou' },
  { name: 'The Atlantic Bell', href: 'https://theatlanticbell.com/rsg-partners-rinngos-to-strengthen-capacity-of-ngos-cbos-csos/' },
  { name: 'The Tide', href: 'https://www.thetidenewsonline.com/2026/12/rsg-partners-rinngos-to-strengthen-ngos-others/' },
  { name: 'Awajis George News', href: 'https://awajisgeorge.blogspot.com/2026/12/rivers-state-ministry-of-social-welfare.html' },
];

const videos = [
  { name: 'Capacity-building partnership on Facebook', href: 'https://www.facebook.com/share/v/1CqkPd3G1F/' },
  { name: 'MoU signing on Facebook', href: 'https://www.facebook.com/share/r/1UyAKs36Gm/' },
];

const audioUrl = '/assets/rinngos-partnership-audio-2026-12-11.mp3';
const groupPhoto = {
  src: '/assets/img/rinngos-step-down-training-group-2026.jpg',
  alt: 'Eight people pose in front of the RINNGOS and Rivers State Government training banner',
  width: 1080,
  height: 809,
};

export const metadata = {
  title: `${story.title} | RINNGOS`,
  description: story.summary,
  alternates: { canonical: story.href },
  openGraph: {
    type: 'article',
    siteName: 'RINNGOS',
    url: story.href,
    title: story.title,
    description: story.summary,
    images: [{ url: groupPhoto.src, alt: groupPhoto.alt, width: groupPhoto.width, height: groupPhoto.height }],
  },
};

export default function RiversRinngosMouPage() {
  return (
    <main>
      <article>
        <header className="page-hero">
          <div className="container">
            <div className="breadcrumbs"><Link href="/news">News &amp; Rimpact</Link> / Rivers State partnership</div>
            <h1>{story.title}</h1>
            <p><time dateTime={story.date}>{story.dateLabel}</time> · Port Harcourt</p>
          </div>
        </header>

        <div className={`container ${styles.story}`}>
          <div className={styles.articleBody}>
            <figure className={`${styles.figure} ${styles.leadPhoto}`}>
              <Image
                src={groupPhoto.src}
                alt={groupPhoto.alt}
                width={groupPhoto.width}
                height={groupPhoto.height}
                sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1240px) 60vw, 760px"
                fetchPriority="high"
                loading="eager"
              />
              <figcaption>Group photograph from the CSO Self-Regulation Step-Down Training in Port Harcourt.</figcaption>
            </figure>
            <p className={styles.lead}>
              The Rivers State Ministry of Social Welfare and Rehabilitation and RINNGOS signed a memorandum of understanding at the close of the CSO Self-Regulation Step-Down Training in Port Harcourt. The partnership aims to help non-governmental, community-based and civil society organisations strengthen how they operate and contribute to local development.
            </p>
            <p>
              Training participants discussed ways to improve board oversight, financial controls and safeguarding. They worked in groups and presented draft Community Development Plans. The workshop also inaugurated the Port Harcourt City LGA steering committee.
            </p>
            <p>
              The workshop communiqué called for registration guidance for community-based organisations and proposed a community planning pilot in Port Harcourt City. It also asked participating organisations to identify one improvement they could implement and document within 90 days.
            </p>
            <p><Link href={stepDownTraining.href}>See the original step-down training announcement</Link></p>

            <section className={`card ${styles.publications}`} aria-labelledby="training-publications">
              <h2 id="training-publications">Workshop publications</h2>
              <ul>
                <li><a href={rimpactSpecialEdition.href}>{rimpactSpecialEdition.linkLabel}</a></li>
                <li>
                  <a href={portHarcourtDeclaration.href}>{portHarcourtDeclaration.linkLabel}</a>
                  <p>{portHarcourtDeclaration.status}</p>
                </li>
              </ul>
              <a href="#training-in-pictures">See training photos</a>
            </section>

            <figure className={styles.figure}>
              <div className={styles.photo}>
                <Image
                  src="/assets/img/the-tide-rinngos-training-2026-12-11.png"
                  alt="Participants and officials pose for a group photograph at the RINNGOS capacity-building training in Port Harcourt"
                  width={1200}
                  height={1600}
                  sizes="(max-width: 760px) calc((100vw - 40px) * 1.37), 1030px"
                />
              </div>
              <figcaption>Participants at the Port Harcourt training with Permanent Secretary Lauretta Davies-Dimkpa and RINNGOS President Prof. Mina Margaret Ogbanga. Photograph from <cite>The Tide</cite>, 11 December 2026.</figcaption>
            </figure>
          </div>

          <aside className={`card ${styles.coverage}`} aria-labelledby="media-coverage">
            <h2 id="media-coverage">Media coverage</h2>
            <ul>
              {coverage.map(({ name, href }) => <li key={href}><a href={href}>{name}</a></li>)}
            </ul>
            <h3>Video coverage</h3>
            <ul>
              {videos.map(({ name, href }) => <li key={href}><a href={href}>{name}</a></li>)}
            </ul>
            <h3 id="partnership-audio">Audio recording</h3>
            <audio aria-labelledby="partnership-audio" className={styles.audio} controls preload="metadata" src={audioUrl} />
            <a href={audioUrl}>Open the audio file (MP3)</a>
          </aside>
        </div>

        <section className={`section alt ${styles.gallery}`} aria-labelledby="training-in-pictures">
          <div className="container">
            <h2 id="training-in-pictures" tabIndex={-1}>Training in pictures</h2>
            <div className={styles.galleryGrid}>
              {trainingPhotos.map(({ src, width, height, alt, caption }) => (
                <figure key={src} className={styles.figure}>
                  <a href={src} aria-label={`View full-size photograph: ${caption}`} className={styles.galleryImage}>
                    <Image src={src} width={width} height={height} alt={alt} sizes="(max-width: 540px) calc(100vw - 40px), (max-width: 800px) 44vw, (max-width: 1240px) 30vw, 388px" />
                  </a>
                  <figcaption>{caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
