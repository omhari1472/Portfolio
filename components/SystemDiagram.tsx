'use client';

import { useEffect, useRef, useState } from 'react';

// The hero: a small backend, running. Requests move from customers through a
// gateway and a queue to workers and the database. "Stop a worker" plays out
// what I am paid for: the queue backs up, the worker restarts by itself, the
// backlog drains, and nothing is sent twice.

type Phase = 'healthy' | 'down' | 'restarting' | 'draining' | 'recovered';

const STATUS: Record<Phase, string> = {
  healthy: 'All healthy. Nothing waiting.',
  down: 'One worker stopped. Jobs are waiting in the queue, none are lost.',
  restarting: 'The worker is restarting by itself.',
  draining: 'Back up. Working through the backlog.',
  recovered: 'Recovered in a few seconds. Nothing was sent twice.',
};

function Lane({ slow, label }: { slow?: boolean; label: string }) {
  return (
    <span className={`lane${slow ? ' slow' : ''}`} role="img" aria-label={label}>
      <i /><i /><i />
    </span>
  );
}

export default function SystemDiagram() {
  const [phase, setPhase] = useState<Phase>('healthy');
  const [waiting, setWaiting] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
  };
  useEffect(() => clear, []);

  function stopWorker() {
    if (phase !== 'healthy') return;
    clear();
    setPhase('down');
    tick.current = setInterval(() => setWaiting((n) => Math.min(n + 1, 9)), 260);
    timers.current.push(setTimeout(() => setPhase('restarting'), 2400));
    timers.current.push(setTimeout(() => {
      if (tick.current) clearInterval(tick.current);
      setPhase('draining');
      tick.current = setInterval(() => setWaiting((n) => {
        if (n <= 1) {
          if (tick.current) clearInterval(tick.current);
          tick.current = null;
          setPhase('recovered');
          timers.current.push(setTimeout(() => setPhase('healthy'), 4200));
          return 0;
        }
        return n - 1;
      }), 170);
    }, 4000));
  }

  const busy = phase !== 'healthy';
  const worker2 = phase === 'down' ? 'stopped' : phase === 'restarting' ? 'starting' : 'ok';
  const slow = phase === 'down' || phase === 'restarting';

  return (
    <div className={`sys phase-${phase}`}>
      <div className="sys-row">
        <div className="node outside">
          <strong>Customers</strong>
          <span>Apps and browsers</span>
        </div>
        <Lane label="Requests travel to the gateway" />

        <div className="private">
          <a className="private-tag" href="#security">Private network. No server here is reachable from the internet.</a>
          <div className="private-row">
            <a className="node" href="#multitenant">
              <strong>Gateway</strong>
              <span>Knows which customer every request belongs to</span>
            </a>
            <Lane label="Work is placed on the queue" />
            <a className="node queue" href="#deliverability">
              <strong>Queue</strong>
              <span>Holds work safely so nothing is sent twice</span>
              <span className="backlog" aria-hidden="true">
                {Array.from({ length: 9 }).map((_, i) => <b key={i} className={i < waiting ? 'on' : ''} />)}
              </span>
              <em>{waiting} waiting</em>
            </a>
            <Lane slow={slow} label="Workers pick up jobs" />
            <a className="node workers" href="#launch">
              <strong>Workers</strong>
              <span>Send, reply and bill</span>
              <span className="chips">
                <b className="w ok">1</b>
                <b className={`w ${worker2}`}>{worker2 === 'stopped' ? 'stopped' : worker2 === 'starting' ? 'starting' : '2'}</b>
                <b className="w ok">3</b>
              </span>
            </a>
            <Lane slow={slow} label="Results are saved" />
            <a className="node" href="#multitenant">
              <strong>Database</strong>
              <span>Each customer can only ever see their own rows</span>
            </a>
          </div>
        </div>
      </div>

      <div className="sys-foot">
        <p className="sys-status" aria-live="polite">
          <span className="lamp" aria-hidden="true" />
          {STATUS[phase]}
        </p>
        <button type="button" className="btn on-blue" onClick={stopWorker} disabled={busy}>
          {busy ? 'Recovering' : 'Stop a worker'}
        </button>
      </div>
    </div>
  );
}
