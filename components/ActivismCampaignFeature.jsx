import Link from 'next/link';
import { activismCampaign } from '@/lib/activism-campaign';
import styles from './ActivismCampaignFeature.module.css';

export default function ActivismCampaignFeature() {
  return (
    <aside className={styles.feature} aria-labelledby="activism-campaign-feature">
      <div>
        <p>{activismCampaign.dates}</p>
        <h2 id="activism-campaign-feature">{activismCampaign.title}</h2>
      </div>
      <Link href={activismCampaign.href} className={`btn ${styles.link}`}>
        Explore the campaign <span aria-hidden="true">→</span>
      </Link>
    </aside>
  );
}
