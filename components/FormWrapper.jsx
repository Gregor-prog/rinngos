'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';

export default function FormWrapper({ name, children, className = 'form-card', acceptingResponses = true }) {
  const [state, setState] = useState({ status: 'idle' });
  const busy = useRef(false);
  const statusRef = useRef(null);
  const statusId = useId();

  useEffect(() => {
    // Remove legacy copies without reading or resending personal information.
    try { localStorage.removeItem(`rinngos_${name}_submissions`); } catch {}
  }, [name]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!acceptingResponses || busy.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    busy.current = true;
    setState({ status: 'pending' });
    try {
      const response = await fetch(`/api/forms/${name}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(20000) });
      const result = await response.json();
      if (!response.ok || !result.reference) throw new Error(result.message || 'We could not confirm delivery. Please try again.');
      form.reset();
      setState({ status: 'success', reference: result.reference });
    } catch (error) {
      setState({ status: 'error', message: error.name === 'TimeoutError' ? 'The service took too long to respond. Please contact the Secretariat if you need to check whether it was received.' : error instanceof TypeError ? 'Connection interrupted. Your submission was not confirmed. Please check your connection and try again.' : error.message });
    } finally {
      busy.current = false;
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  }

  return (
    <form
      name={name}
      method="POST"
      action={`/api/forms/${name}`}
      onSubmit={handleSubmit}
      className={className}
      aria-busy={state.status === 'pending'}
      aria-describedby={statusId}
    >
      {acceptingResponses ? null : <p className="notice">Online submissions are temporarily unavailable. <Link href="/contact">Contact the Secretariat</Link> for assistance.</p>}
      <fieldset className="form-fields" disabled={!acceptingResponses || state.status === 'pending'}>
        <legend className="sr-only">{name.replaceAll('-', ' ')}</legend>
        {children}
      </fieldset>
      <p className="form-privacy">Your details are used to handle this request. <Link href="/privacy">Read our privacy notice</Link>.</p>
      <div id={statusId} ref={statusRef} tabIndex={-1} role="status" aria-live="polite" aria-atomic="true" className={`form-status ${state.status}`}>
        {state.status === 'pending' && 'Submitting… Please wait for confirmation.'}
        {state.status === 'success' && <><strong>Your request has been received.</strong><br />Reference: <span className="submission-reference">{state.reference}</span><br />Keep this reference for follow-up. Registration, approval or booking confirmation will follow a Secretariat review.</>}
        {state.status === 'error' && <><strong>Submission not confirmed.</strong> {state.message} Your entries are still in the form. <Link href="/contact">Contact the Secretariat</Link> if you need help.</>}
      </div>
    </form>
  );
}
