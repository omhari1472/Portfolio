import Image from 'next/image';
import CopyEmail from '@/components/CopyEmail';
import SystemDiagram from '@/components/SystemDiagram';
import ThemeToggle from '@/components/ThemeToggle';
import { beyond, cases, experience, me, more, now, outcomes, principles, stack, story } from '@/lib/content';

// Where in the system each case study lives, matching the diagram in the hero.
const WHERE: Record<string, string> = {
  multitenant: 'Gateway and database',
  launch: 'Workers',
  deliverability: 'Queue',
  security: 'Private network',
};

export default function Home() {
  return (
    <>
      <div className="blue" id="top">
        <header className="nav wrap">
          <a className="mark" href="#top">Hari Om</a>
          <nav aria-label="Sections">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#how">How I work</a>
            <a href="#experience">Experience</a>
          </nav>
          <div className="nav-end">
            <ThemeToggle />
            <a className="btn on-blue solid" href="#contact">Get in touch</a>
          </div>
        </header>

        <section className="hero wrap">
          <h1>
            <span>The part of</span>
            <span>the product</span>
            <span>you never see.</span>
          </h1>
          <p className="hero-sub">
            I’m Hari Om, a backend engineer. I build the APIs, queues and servers behind a product, and then I stay and keep them running.
          </p>
          <SystemDiagram />
        </section>
      </div>

      <main id="main">
        <section className="wrap band" id="about">
          <div className="about">
            <div className="about-main">
              <h2>The short version</h2>
              {story.map((p, i) => (
                <p className={i === 0 ? 'lead' : undefined} key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <aside className="about-side">
              <Image className="portrait" src="/images/avatar.jpg" alt="Hari Om" width={432} height={592} sizes="(max-width: 900px) 50vw, 300px" />
              <div className="now">
                <h3>Right now</h3>
                <p className="now-t">{now.title}</p>
                <p className="now-m">{now.meta}</p>
                <ul>
                  {now.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </aside>
          </div>

          <dl className="facts">
            {outcomes.map((o) => (
              <div key={o.label}>
                <dd>{o.value}</dd>
                <dt>{o.label}</dt>
                <p>{o.note}</p>
              </div>
            ))}
          </dl>
        </section>

        <section className="work" id="work">
          <div className="wrap">
            <div className="intro">
              <h2>Four problems, and what I did about them</h2>
              <p>Each one is running in production today. I have kept them short: the problem, the approach, the part that was actually hard, and what changed.</p>
            </div>

            {cases.map((c) => (
              <article className="case" key={c.id} id={c.id}>
                <header className="case-head">
                  <div>
                    <p className="where"><span className="pin" aria-hidden="true" />{WHERE[c.id]}</p>
                    <h3>{c.title}</h3>
                  </div>
                  <p className="result">
                    <strong>{c.result.value}</strong>
                    <span>{c.result.label}</span>
                  </p>
                </header>
                <div className="case-cols">
                  <div>
                    <h4>The problem</h4>
                    <p>{c.problem}</p>
                  </div>
                  <div>
                    <h4>What I did</h4>
                    <p>{c.approach}</p>
                  </div>
                  <div className="hard">
                    <h4>The hard part</h4>
                    <p>{c.hard}</p>
                  </div>
                </div>
                <footer className="case-foot">
                  <ul className="changed" aria-label="What changed">
                    {c.outcome.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                  <p className="tools"><span className="sr">Built with </span>{c.stack.join(', ')}</p>
                </footer>
              </article>
            ))}

            <h3 className="also-h">Also built</h3>
            <ul className="also">
              {more.map((m) => (
                <li key={m.title}>
                  <h4>{m.title}</h4>
                  <p className="also-where">{m.where}</p>
                  <p>{m.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap band" id="how">
          <div className="intro">
            <h2>What you get when you hire me</h2>
          </div>
          <ul className="principles">
            {principles.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap band" id="experience">
          <div className="intro">
            <h2>Where I have worked</h2>
          </div>
          <ol className="jobs">
            {experience.map((x) => (
              <li key={x.company + x.period}>
                <p className="when">{x.period}<span>{x.place}</span></p>
                <div>
                  <h3>{x.role}, {x.company}</h3>
                  <p>{x.line}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="two">
            <div>
              <h3>Tools I use</h3>
              <dl className="tools-list">
                {stack.map((g) => (
                  <div key={g.group}>
                    <dt>{g.group}</dt>
                    <dd>{g.items.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3>Before work</h3>
              <ul className="before">
                {beyond.map((b) => (
                  <li key={b.title}>
                    <span>{b.year}</span>
                    <div>
                      <h4>{b.title}</h4>
                      <p>{b.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="blue contact" id="contact">
        <div className="wrap">
          <h2>Have a backend that needs an owner?</h2>
          <p className="contact-sub">{me.availability} Tell me what you are building and what keeps breaking. I reply within a day.</p>
          <a className="mail" href={`mailto:${me.email}`}>{me.email}</a>
          <div className="actions">
            <CopyEmail email={me.email} />
            <a className="btn on-blue" href={me.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="btn on-blue" href={me.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
          <p className="fine">
            <span>© {new Date().getFullYear()} Hari Om</span>
            <span>{me.location}, {me.timezone}</span>
            <a href="#top">Back to top</a>
          </p>
        </div>
      </footer>
    </>
  );
}
