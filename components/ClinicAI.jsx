'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

function guidanceText(text) {
  return text.split(/(https:\/\/[^\s]+)/g).map((part, index) => part.startsWith('https://') ? <a key={index} href={part} target="_blank" rel="noopener noreferrer">{part}<span className="sr-only"> (opens in a new tab)</span></a> : part);
}

export default function ClinicAI() {
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Welcome to RINNGOS Clinic. Ask a general question about NGO operations. This service searches a curated knowledge base.' }]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const busy = useRef(false);
  const chatLogRef = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => { if (chatLogRef.current) chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight; }, [messages, pending]);

  async function send(question) {
    const query = (question || input).trim();
    if (!query || busy.current) return;
    busy.current = true; setPending(true); setError('');
    try {
      const response = await fetch('/api/clinic', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query }), signal: AbortSignal.timeout(20000) });
      const result = await response.json();
      if (!response.ok || !result.answer) throw new Error(result.message || 'Guidance is unavailable. Please try again later.');
      setMessages((previous) => [...previous, { sender: 'user', text: query }, { sender: 'bot', text: result.answer }]);
      setInput('');
    } catch (failure) { setError(failure instanceof TypeError ? 'Connection interrupted. Your question was not answered. Please try again.' : failure.message); }
    finally { busy.current = false; setPending(false); inputRef.current?.focus(); }
  }
  const topics = ['NGO registration', 'Funding readiness', 'Self-regulation', 'Community development planning', 'Safeguarding', 'Extractive justice'];
  return <div className="clinic">
    <aside className="clinic-sidebar"><h2 id="topics">Guidance Topics</h2><div className="pill-grid">{topics.map((topic) => <button key={topic} className="filter-btn" disabled={pending} onClick={() => { setInput(topic); inputRef.current?.focus(); }}>{topic}</button>)}</div><p>Answers come from the Secretariat-maintained knowledge base. This is a keyword-based guidance service.</p><Link href="/contact">Ask a person at the Secretariat →</Link><p><Link href="/regulatory-policies">Policy and regulatory references</Link></p></aside>
    <div className="clinic-chat"><div className="chat-log" ref={chatLogRef} role="log" aria-label="Clinic conversation" aria-live="polite" aria-relevant="additions">{messages.map((message, index) => <div key={index} className={'bubble ' + message.sender}><span className="sr-only">{message.sender === 'bot' ? 'Clinic: ' : 'You: '}</span>{message.sender === 'bot' ? guidanceText(message.text) : message.text}</div>)}</div>
      <div role="status" aria-live="polite">{pending && 'Finding guidance…'}{error && <p className="form-status error">{error} <Link href="/contact">Contact the Secretariat</Link>.</p>}</div>
      <form className="chat-form" onSubmit={(event) => { event.preventDefault(); send(); }} aria-busy={pending}><label className="sr-only" htmlFor="clinic-question">Your general NGO question</label><input id="clinic-question" ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} maxLength={2000} placeholder="Ask a general NGO question…" required /><button type="submit" disabled={pending}>{pending ? 'Finding…' : 'Send'}</button></form>
    </div>
  </div>;
}
