import Image from 'next/image';
import CopyEmail from '@/components/CopyEmail';
import ThemeToggle from '@/components/ThemeToggle';
import { beyond, cases, experience, me, more, now, outcomes, principles, stack, story } from '@/lib/content';

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

function SectionHead({ index, label, title, lede }: { index: string; label: string; title: string; lede?: string }) {
  return (
    <header className="head reveal">
      <p className="eyebrow"><span>{index}</span>{label}</p>
      <h2>{title}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="mark" href="#top" aria-label="Hari Om, back to top">
            <span className="mark-box" aria-hidden="true">H</span>
            <span>Hari Om</span>
          </a>
          <nav aria-label="Sections">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#how">How I work</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="nav-end">
            <ThemeToggle />
            <a className="btn solid small" href={`mailto:${me.email}`}>Email me</a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <p className="status"><span className="dot" aria-hidden="true" />{me.status}</p>
            <h1>
              Backend engineer who ships, <em>then keeps it running.</em>
            </h1>
            <p className="hero-sub">{me.intro}</p>
            <div className="actions">
              <a className="btn solid" href="#work">Read the case studies</a>
              <a className="btn ghost" href={me.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
              <a className="btn ghost" href={me.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>
            </div>
          </div>

          <aside className="now" aria-label="What I am doing now">
            <p className="tag"><span className="dot" aria-hidden="true" />Right now</p>
            <h2 className="now-t">{now.title}</h2>
            <p className="now-m">{now.meta}</p>
            <ul>
              {now.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </aside>

          <dl className="stats">
            {outcomes.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
                <p>{s.note}</p>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap section" id="about">
          <SectionHead index="01" label="About" title="The short version" />
          <div className="about">
            <div className="portrait reveal">
              <Image src="/images/avatar.jpg" alt="Hari Om" width={432} height={592} sizes="(max-width: 800px) 60vw, 280px" priority={false} />
              <p>{me.location}<br />{me.timezone}</p>
            </div>
            <div className="story">
              {story.map((p, i) => (
                <p className={`reveal${i === 0 ? ' lead' : ''}`} key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap section" id="work">
          <SectionHead
            index="02"
            label="Case studies"
            title="Four problems, and what I did about them"
            lede="Each one is running in production today. I have kept them short: the problem, the approach, the part that was actually hard, and what changed."
          />
          <div className="cases">
            {cases.map((c, i) => (
              <article className="case reveal" key={c.id} id={c.id}>
                <div className="case-side">
                  <p className="card-k"><span>{String(i + 1).padStart(2, '0')}</span>{c.tag}</p>
                  <h3>{c.title}</h3>
                  <p className="case-result">
                    <strong>{c.result.value}</strong>
                    <span>{c.result.label}</span>
                  </p>
                </div>
                <div className="case-body">
                  <dl>
                    <div>
                      <dt>The problem</dt>
                      <dd>{c.problem}</dd>
                    </div>
                    <div>
                      <dt>What I did</dt>
                      <dd>{c.approach}</dd>
                    </div>
                    <div className="hard">
                      <dt>The hard part</dt>
                      <dd>{c.hard}</dd>
                    </div>
                  </dl>
                  <ul className="proof" aria-label="What changed">
                    {c.outcome.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                  <ul className="chips" aria-label="Built with">
                    {c.stack.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <h3 className="sub-h reveal">Also built</h3>
          <ul className="more">
            {more.map((m) => (
              <li className="reveal" key={m.title}>
                <div>
                  <h4>{m.title}</h4>
                  <p className="e-where">{m.where}</p>
                </div>
                <p className="e-body">{m.line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section" id="how">
          <SectionHead index="03" label="How I work" title="What you get when you hire me" />
          <ol className="principles">
            {principles.map((p, i) => (
              <li className="reveal" key={p.title}>
                <span className="p-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap section" id="experience">
          <SectionHead index="04" label="Experience" title="Where I have worked" />
          <ol className="timeline">
            {experience.map((x) => (
              <li className="reveal" key={x.company + x.period}>
                <div className="t-when">
                  <p>{x.period}</p>
                  <p>{x.place}</p>
                </div>
                <div className="t-what">
                  <h3>{x.role} <span>at {x.company}</span></h3>
                  <p className="t-about">{x.line}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="two">
            <div className="reveal">
              <h3 className="mini-h">Tools I use</h3>
              <dl className="stack">
                {stack.map((g) => (
                  <div key={g.group}>
                    <dt>{g.group}</dt>
                    <dd>{g.items.join(' · ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="reveal">
              <h3 className="mini-h">Before work</h3>
              <ol className="years">
                {beyond.map((b) => (
                  <li key={b.title}>
                    <span className="y">{b.year}</span>
                    <div>
                      <h4>{b.title}</h4>
                      <p>{b.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-in reveal">
            <p className="eyebrow"><span>05</span>Contact</p>
            <h2>Have a backend that needs an owner?</h2>
            <p className="lede">{me.availability} Tell me what you are building and what keeps breaking. I reply within a day.</p>
            <a className="mail" href={`mailto:${me.email}`}>{me.email}</a>
            <div className="actions">
              <CopyEmail email={me.email} />
              <a className="btn ghost" href={me.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
              <a className="btn ghost" href={me.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <p>© {new Date().getFullYear()} Hari Om</p>
        <p>Built with Next.js. No trackers.</p>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
