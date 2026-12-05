import Link from 'next/link';
import { isStepDownTrainingUpcoming, stepDownTraining } from '@/lib/announcements';
import { publicCollection } from '@/lib/api-server';
import { splitEvents, eventDate } from '@/lib/events';

export default async function UpcomingEvent() {
  const trainingUpcoming = isStepDownTrainingUpcoming();
  const { items, unavailable } = await publicCollection('events');
  const next = splitEvents(items).upcoming[0];
  return <div className="ref-webinar-body"><div className="ref-webinar-details">
    {trainingUpcoming ? <><h4>{stepDownTraining.title}</h4><p><time dateTime={stepDownTraining.date}>{eventDate(stepDownTraining.date)}</time></p><p>{stepDownTraining.location}</p><Link href={stepDownTraining.href} className="ref-text-link">Training details and registration →</Link></> : next ? <><h4>{next.title}</h4><p><time dateTime={next.date}>{eventDate(next.date)}</time></p><p>{next.location}</p></> : <><h4>Learning & Events</h4><p>{unavailable ? 'The calendar is temporarily unavailable.' : 'Confirmed upcoming dates will appear here.'}</p></>}
    <Link href="/webinars" className="ref-text-link">View Events & Booking →</Link>
  </div></div>;
}
