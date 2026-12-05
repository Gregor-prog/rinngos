import Link from 'next/link';
import FormWrapper from '@/components/FormWrapper';
import { isStepDownTrainingUpcoming, stepDownTraining } from '@/lib/announcements';
import { publicCollection } from '@/lib/api-server';
import { splitEvents, eventDate } from '@/lib/events';

export const dynamic = 'force-dynamic';
export const metadata = { alternates: { canonical: '/webinars' }, title: 'Events & Co-Working | RINNGOS', description: 'Confirmed learning events and co-working booking requests.' };

export default async function WebinarsPage() {
  const trainingUpcoming = isStepDownTrainingUpcoming();
  const { items, unavailable } = await publicCollection('events');
  const { upcoming, past } = splitEvents(items);
  return <main>
    <section className="page-hero"><div className="container"><div className="breadcrumbs"><Link href="/">Home</Link> / Events & Co-Working</div><h1>Webinars, Events & Co-Working</h1><p>Register for confirmed events or request a co-working date at the Secretariat. All times are shown in West Africa Time.</p></div></section>
    <section className="section"><div className="container"><h2>Upcoming Events</h2>
      <div className="schedule">
        {trainingUpcoming && <article className="schedule-item">
          <div><h3>{stepDownTraining.title}</h3><p><time dateTime={stepDownTraining.date}>{eventDate(stepDownTraining.date)}</time> · {stepDownTraining.location}</p><p>In-person training for eligible RINNGOS member organisations.</p></div>
          <Link href={stepDownTraining.href} className="btn btn-green">Training details and registration</Link>
        </article>}
        {upcoming.map((event) => <article className="schedule-item" key={event.id}><div><h3>{event.title}</h3><p><time dateTime={event.date}>{eventDate(event.date)}</time> · {event.location}</p><p>{event.description}</p>{event.capacity && <p>Capacity: {event.capacity} places</p>}</div><a className="btn btn-green" href="#webinar-register">Register</a></article>)}
      </div>
      {unavailable ? <p className="notice">The event calendar is temporarily unavailable. Please try again later or contact the Secretariat.</p> : !upcoming.length && !trainingUpcoming && <p className="notice">No upcoming events are published. Please check back for confirmed dates.</p>}
    </div></section>
    <section id="webinar-register" className="section alt"><div className="container grid-2"><div><h2>Event Registration</h2>
      {upcoming.length > 0 && !unavailable ? <FormWrapper name="webinar-registration">
        <div className="form-grid"><div className="field full"><label htmlFor="wName">Full Name *</label><input id="wName" name="fullName" autoComplete="name" required /></div><div className="field full"><label htmlFor="wEmail">Email Address *</label><input id="wEmail" type="email" name="email" autoComplete="email" spellCheck={false} required /></div><div className="field full"><label htmlFor="wSession">Select Event *</label><select id="wSession" name="eventId" required defaultValue=""><option value="" disabled>Choose a confirmed event</option>{upcoming.map((event) => <option key={event.id} value={event.id}>{event.title} — {eventDate(event.date)}</option>)}</select></div></div><button type="submit" className="btn btn-green">Submit Registration</button>
      </FormWrapper> : trainingUpcoming ? <p><Link href={stepDownTraining.href}>Find registration instructions for the CSO Step-Down Training</Link>.</p> : <p>Registration opens when a confirmed upcoming event is published. <Link href="/contact">Ask about future sessions</Link>.</p>}
    </div><div><h2>Co-Working Booking Request</h2><p>Submit a preferred date. The Secretariat will confirm availability before your booking is final.</p>
      <FormWrapper name="coworking-booking"><div className="form-grid"><div className="field full"><label htmlFor="cName">Full Name / Organisation *</label><input id="cName" name="fullName" autoComplete="name" required /></div><div className="field full"><label htmlFor="cEmail">Email Address *</label><input id="cEmail" type="email" name="email" autoComplete="email" spellCheck={false} required /></div><div className="field full"><label htmlFor="cDate">Preferred Date *</label><input id="cDate" type="date" name="date" min={new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())} required /></div></div><button type="submit" className="btn btn-blue">Request Booking</button></FormWrapper>
    </div></div></section>
    <section id="past" className="section"><div className="container"><h2>Past Events & Recordings</h2>{past.length ? past.map((event) => <article className="card" key={event.id}><h3>{event.title}</h3><time dateTime={event.date}>{eventDate(event.date)}</time><p>{event.description}</p><p>Recordings are listed in the resource library when approved for publication.</p><Link href={'/resources?q=' + encodeURIComponent(event.title)}>Find related resources →</Link></article>) : <p>No past events are published yet.</p>}</div></section>
  </main>;
}
