'use client';

import { useEffect, useRef, useState } from 'react';
import type { CaseStudy } from '@/lib/content';

// One case study told as a short animated story. The picture stays pinned
// while you scroll through three steps (the problem, what I did, the hard
// part), and changes with each one.

const TENANTS = ['#ffb020', '#7cf5c4', '#ff8fb1', '#9fb4ff', '#ffe27a', '#c4a1ff'];
const DOMAINS = 173;
// 173 is prime, so this visits every position once: exactly 78 land under 78.
const burnt = (i: number) => (i * 37) % DOMAINS < 78;

function Lock() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function Multitenant() {
  return (
    <div className="sc mt">
      <div className="mt-many">
        {TENANTS.map((c) => <span key={c} style={{ '--c': c } as React.CSSProperties}><i /></span>)}
      </div>
      <div className="mt-one">
        {TENANTS.map((c, i) => <span key={c} style={{ '--c': c, '--i': i } as React.CSSProperties}><i /></span>)}
        <b className="mt-leak" />
        <em className="mt-block"><Lock />Blocked</em>
      </div>
    </div>
  );
}

function Launch() {
  return (
    <div className="sc ln">
      <p className="ln-empty">empty repository</p>
      <ul className="ln-stack">
        {['Reply agent', 'Launch agent', 'Billing', 'First API'].map((t, i) => <li key={t} style={{ '--i': 3 - i } as React.CSSProperties}>{t}</li>)}
      </ul>
      <p className="ln-live"><i />Live, October 2026</p>
      <p className="ln-quiet"><i />A campaign has sent nothing for an hour<b>Alert sent</b></p>
    </div>
  );
}

function Deliverability() {
  return (
    <div className="sc dv">
      <div className="dv-lanes">
        <p><span>Inbox</span><em className="lane"><i /></em></p>
        <p className="spam"><span>Spam</span><em className="lane"><i /><i /><i /></em></p>
      </div>
      <div className="dv-grid">
        {Array.from({ length: DOMAINS }).map((_, i) => <i key={i} className={burnt(i) ? 'b' : undefined} style={{ '--d': `${(i % 29) * 28}ms` } as React.CSSProperties} />)}
      </div>
    </div>
  );
}

function Security() {
  return (
    <div className="sc se">
      <div className="se-ring" />
      <div className="se-server">Servers</div>
      {Array.from({ length: 8 }).map((_, i) => <i key={i} className="atk" style={{ '--a': `${i * 45 + 12}deg`, '--i': i } as React.CSSProperties}><b /></i>)}
      <p className="se-key"><Lock />Session locked to the browser</p>
    </div>
  );
}

const SCENES: Record<string, () => React.JSX.Element> = { multitenant: Multitenant, launch: Launch, deliverability: Deliverability, security: Security };

export default function CaseStory({ study, where }: { study: CaseStudy; where: string }) {
  const [step, setStep] = useState(1);
  const steps = useRef<HTMLDivElement>(null);
  const Scene = SCENES[study.id];

  // Whichever step is crossing the middle of the screen is the one on stage.
  useEffect(() => {
    const root = steps.current;
    if (!root) return;
    const seen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.s));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    root.querySelectorAll('[data-s]').forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);

  const parts = [
    { label: 'The problem', text: study.problem },
    { label: 'What I did', text: study.approach },
    { label: 'The hard part', text: study.hard },
  ];

  return (
    <article className="case" id={study.id}>
      <header className="case-head">
        <div>
          <p className="where"><span className="pin" aria-hidden="true" />{where}</p>
          <h3>{study.title}</h3>
        </div>
        <p className="result">
          <strong>{study.result.value}</strong>
          <span>{study.result.label}</span>
        </p>
      </header>

      <div className="case-grid">
        <div className="stage" data-step={step} aria-hidden="true">
          {Scene ? <Scene /> : null}
          <p className="cap" key={step}>{study.captions[step - 1]}</p>
          <span className="ticks">{[1, 2, 3].map((n) => <i key={n} className={n === step ? 'on' : undefined} />)}</span>
        </div>

        <div className="steps" ref={steps}>
          {parts.map((p, i) => (
            <section key={p.label} data-s={i + 1} className={`step${step === i + 1 ? ' on' : ''}${i === 2 ? ' hard' : ''}`}>
              <h4>{p.label}</h4>
              <p>{p.text}</p>
            </section>
          ))}
          <footer className="case-foot">
            <ul className="changed" aria-label="What changed">
              {study.outcome.map((o) => <li key={o}>{o}</li>)}
            </ul>
            <p className="tools"><span className="sr">Built with </span>{study.stack.join(', ')}</p>
          </footer>
        </div>
      </div>
    </article>
  );
}
