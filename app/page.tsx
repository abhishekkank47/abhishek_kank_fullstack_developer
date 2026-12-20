import type { CSSProperties } from "react";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";
import FolderTabs from "@/components/FolderTabs";
import MotionKit from "@/components/MotionKit";
import NavTabs from "@/components/NavTabs";

const LETTERS = [
  { surface: "m-surface", text: "Broker-independent trade imports now cover 90% of Forex, Crypto and Indices CFD brokers worldwide — no paid third-party broker APIs.", name: "BeyondPnl", role: "Founder & Full Stack Engineer" },
  { surface: "m-surface-2", text: "Moving transaction workflows onto RabbitMQ cut inter-service failures by 40% and made the ridesharing backend fault-tolerant.", name: "eZpedal Rideshare", role: "Full Stack Developer" },
  { surface: "m-surface-3", text: "The legacy website backend was migrated to Node.js, TypeScript, MongoDB, Docker and Redis in two weeks, speeding up deployments by 60%.", name: "eZpedal Rideshare", role: "Full Stack Developer" },
  { surface: "m-surface-4", text: "Hosting and infrastructure costs stay close to zero on free-tier services, with Redis rate limiting keeping the API secure.", name: "BeyondPnl", role: "Founder & Full Stack Engineer" },
  { surface: "m-surface", text: "MQTT telemetry from IoT e-bikes feeds a live tracking dashboard with sub-second latency for multiple vehicles at once.", name: "eZpedal Rideshare", role: "Full Stack Developer" },
] as const;

export default function HomePage() {
  return (
    <>
      <MotionKit />
      <NavTabs />
      <main>
        <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
          <div className="opening__screen opening__screen--inside">
            <div className="opening__inside l-sheet m-surface-2">
              <h1 className="opening__title m-text-2" id="opening-title">Abhishek Kank</h1>
              <p className="opening__intro m-text-5">I&rsquo;m Abhishek Kank, a full stack developer in Pune. I design, build and deploy end-to-end web applications typed backends, REST APIs, real-time systems and responsive frontends with a focus on reliability, performance and maintainable architecture.</p>
              <div className="opening__actions">
                <a className="m-btn" href="#contact"><span className="m-btn__label">Get in touch</span></a>
                <a className="m-link" href="#folder">See what I&rsquo;ve shipped &rarr;</a>
              </div>
              <ul className="opening__spell">
                <li><span className="opening__name">Node.js</span><span className="m-badge-2">APIs &amp; services</span></li>
                <li><span className="opening__name">Next.js</span><span className="m-badge-3">React frontends</span></li>
                <li><span className="opening__name">MongoDB</span><span className="m-badge-2">Document data</span></li>
                <li><span className="opening__name">PostgreSQL</span><span className="m-badge-2">Relational data</span></li>
                <li><span className="opening__name">Docker</span><span className="m-badge-3">Deploy &amp; CI</span></li>
              </ul>
              <div className="opening__pics">
                <figure className="opening__pic">
                  <div className="m-stamp"><img style={{ background: "#262626" }} src="https://images.unsplash.com/photo-1745270917331-787c80129680?auto=format&fit=crop&w=600&q=60" alt="TypeScript code open in a dark editor" width={600} height={800} loading="lazy" /></div>
                  <figcaption className="m-text-4">BeyondPnl, in production</figcaption>
                </figure>
                <figure className="opening__pic">
                  <div className="m-stamp"><img style={{ background: "#737359" }} src="https://images.unsplash.com/photo-1528033978085-52f315289665?auto=format&fit=crop&w=600&q=60" alt="An analytics dashboard with charts on a screen" width={600} height={800} loading="lazy" /></div>
                  <figcaption className="m-text-4">eZpedal Rideshare, live</figcaption>
                </figure>
              </div>
              
              <div className="opening__social">
                <a className="m-btn" href="https://www.linkedin.com/in/abhishek-kank-ak47" target="_blank" rel="noopener"><span className="m-btn__label">LinkedIn</span></a>
                <a className="m-btn" href="https://github.com/abhishekkank47" target="_blank" rel="noopener"><span className="m-btn__label">GitHub</span></a>
                <a className="m-btn" href="/cv.pdf" target="_blank" rel="noopener"><span className="m-btn__label">See my CV &rarr;</span></a>
              </div>
              <span className="opening__ghost2 m-ghost-2" aria-hidden="true" data-8b-motion="press"></span>
              <span className="opening__cast" aria-hidden="true"></span>
            </div>
          </div>
        </section>

        <section id="case" data-8b-section="case" aria-labelledby="case-title">
          <div className="case__sheet l-sheet m-surface-3">
            <div className="case__head">
              <h2 className="case__title m-text-2" id="case-title">How I Build Products</h2>
              <p className="case__lead m-text-5">From database schema to deployed UI, here is how I work across the stack frontend, backend, data and delivery as a full stack developer. The tree maps how the layers connect from the single root to the twelve leaves and where each one shows up in the projects above.</p>
            </div>
            <div className="case__track">
              <div className="case__stage">
                <ol className="case__chart" data-8b-items="" data-8b-fixed="15" style={{ "--n": 15 } as CSSProperties} aria-label="Full stack development skills">
                  <li className="case__person case__person--g0" style={{ "--i": 0 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Full stack</span><span className="case__meta m-text-3">design, build, ship</span></li>
                  <li className="case__person case__person--g1" style={{ "--i": 1 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Frontend</span><span className="case__meta m-text-3">interfaces &amp; UX</span></li>
                  <li className="case__person case__person--g1" style={{ "--i": 2 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Backend</span><span className="case__meta m-text-3">APIs &amp; data</span></li>
                  <li className="case__person case__person--g2" style={{ "--i": 3 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">React &amp; Next.js</span><span className="case__meta m-text-3">web apps</span></li>
                  <li className="case__person case__person--g2" style={{ "--i": 4 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Responsive UI</span><span className="case__meta m-text-3">Tailwind, motion</span></li>
                  <li className="case__person case__person--g2" style={{ "--i": 5 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">APIs &amp; services</span><span className="case__meta m-text-3">REST, microservices</span></li>
                  <li className="case__person case__person--g2" style={{ "--i": 6 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Data &amp; caching</span><span className="case__meta m-text-3">SQL, NoSQL, Redis</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 7 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">TypeScript</span><span className="case__meta m-text-3">typed end to end</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 8 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Node.js</span><span className="case__meta m-text-3">runtime &amp; tooling</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 9 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">PostgreSQL</span><span className="case__meta m-text-3">relational data</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 10 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">MongoDB</span><span className="case__meta m-text-3">document data</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 11 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Auth &amp; security</span><span className="case__meta m-text-3">JWT, OAuth, OTP</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 12 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Real-time</span><span className="case__meta m-text-3">MQTT, RabbitMQ</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 13 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Docker &amp; CI/CD</span><span className="case__meta m-text-3">containers, deploy</span></li>
                  <li className="case__person case__person--g3" style={{ "--i": 14 } as CSSProperties}><span className="case__dot"></span><span className="case__name m-text-6">Cloud</span><span className="case__meta m-text-3">AWS, Vercel, Render</span></li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section id="archives" data-8b-section="archives" aria-labelledby="archives-title">
          <div className="archives__inner l-sheet">
            <div className="archives__page">
              <div className="archives__frame">
                <img style={{ background: "#1b1b1b" }} className="archives__ledger" data-8b-copies="1" src="https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&w=600&q=60" alt="A screen filled with code on a dark background" width={900} height={1200} loading="lazy" />
              </div>
            </div>
            <div className="archives__text">
              <h2 className="archives__title m-text-2" id="archives-title">Every layer, end to end</h2>
              <p className="archives__lead m-text-5">I work across the stack: typed backends, responsive frontends, relational and document databases, queues, containers and cloud. Here is what I reach for, layer by layer.</p>
              <ol className="archives__list" data-8b-items="" style={{ "--n": 6 } as CSSProperties}>
                <li className="archives__item" style={{ "--i": 0 } as CSSProperties}><h3 className="archives__name m-text-6" data-8b-motion="mark" data-8b-enter="82% toggle">Backend services</h3><p className="m-text">Node.js, Express.js, RESTful APIs, microservices architecture, Prisma ORM and TypeORM.</p></li>
                <li className="archives__item" style={{ "--i": 1 } as CSSProperties}><h3 className="archives__name m-text-6" data-8b-motion="mark" data-8b-enter="82% toggle">Frontend interfaces</h3><p className="m-text">React.js, Next.js, Tailwind CSS, Framer Motion and Bootstrap, built responsive and accessible.</p></li>
                <li className="archives__item" style={{ "--i": 2 } as CSSProperties}><h3 className="archives__name m-text-6" data-8b-motion="mark" data-8b-enter="82% toggle">Databases and caching</h3><p className="m-text">PostgreSQL, MongoDB, MySQL and Redis for reliable data and fast reads.</p></li>
                <li className="archives__item" style={{ "--i": 3 } as CSSProperties}><h3 className="archives__name m-text-6" data-8b-motion="mark" data-8b-enter="82% toggle">DevOps and cloud</h3><p className="m-text">Docker, AWS, DigitalOcean, Vercel, Render and Cloudflare for shipping and running services.</p></li>
                <li className="archives__item" style={{ "--i": 4 } as CSSProperties}><h3 className="archives__name m-text-6" data-8b-motion="mark" data-8b-enter="82% toggle">Messaging and IoT</h3><p className="m-text">RabbitMQ, MQTT and event-driven architecture for real-time, fault-tolerant systems.</p></li>
                <li className="archives__item" style={{ "--i": 5 } as CSSProperties}><h3 className="archives__name m-text-6" data-8b-motion="mark" data-8b-enter="82% toggle">Auth and AI-assisted development</h3><p className="m-text">JWT, OAuth, OIDC and phone OTP authentication; Claude, Devin and prompt action verification flows in the day-to-day.</p></li>
              </ol>
            </div>
          </div>
        </section>

        <section id="folder" data-8b-section="folder" aria-labelledby="folder-title">
          <div className="folder__sheet l-sheet m-surface-2">
            <h2 className="folder__title m-text-2" id="folder-title">Things I&rsquo;ve shipped</h2>
            <p className="folder__lead m-text-5">A few builds in production and in the portfolio: a SaaS, a real-time backend, a microservices platform and a full-stack store.</p>
            <FolderTabs />
          </div>
        </section>

        <section id="people" data-8b-section="people" aria-labelledby="people-title">
          <div className="people__sheet l-sheet m-surface">
            <h2 className="people__title m-text-2" id="people-title">What I bring</h2>
            <p className="people__lead m-text-5">Four things I do well, and one rule: ship it, measure it, keep it running.</p>
            <ul className="people__grid" data-8b-items="" data-8b-fixed="4">
              <li className="people__card" style={{ "--i": 0, "--people-div-people-stamp-translate-from": "207px", "--people-div-people-stamp-translate-from-2": "0px", "--people-div-people-stamp-rotate-to": "-1.5deg", "--people-div-people-stamp-translate-from-m": "6.5px", "--people-div-people-stamp-translate-from-2-m": "0px" } as CSSProperties}>
                <div className="people__stamp m-stamp"><img style={{ background: "#262626" }} src="https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?auto=format&fit=crop&w=480&q=60" alt="Code on a dark screen" width={480} height={600} loading="lazy" /></div>
                <h3 className="people__name m-text-6">Backend architecture</h3>
                <p className="m-badge-2">APIs, services, data</p>
              </li>
              <li className="people__card" style={{ "--i": 1, "--people-div-people-stamp-translate-from": "187px", "--people-div-people-stamp-translate-from-2": "0px", "--people-div-people-stamp-rotate-to": "1.2deg", "--people-div-people-stamp-translate-from-m": "-7.5px", "--people-div-people-stamp-translate-from-2-m": "0px" } as CSSProperties}>
                <div className="people__stamp m-stamp"><img style={{ background: "#404040" }} src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=480&q=60" alt="A team working on laptops" width={480} height={600} loading="lazy" /></div>
                <h3 className="people__name m-text-6">Frontend delivery</h3>
                <p className="m-badge">React, Next.js, Tailwind</p>
              </li>
              <li className="people__card" style={{ "--i": 2, "--people-div-people-stamp-translate-from": "-187px", "--people-div-people-stamp-translate-from-2": "221px", "--people-div-people-stamp-rotate-to": "-0.8deg", "--people-div-people-stamp-translate-from-m": "6.5px", "--people-div-people-stamp-translate-from-2-m": "-110px" } as CSSProperties}>
                <div className="people__stamp m-stamp"><img style={{ background: "#c0c0c0" }} src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=480&q=60" alt="Server racks in a data centre" width={480} height={600} loading="lazy" /></div>
                <h3 className="people__name m-text-6">Real-time systems</h3>
                <p className="m-badge-3">MQTT, RabbitMQ, IoT</p>
              </li>
              <li className="people__card" style={{ "--i": 3, "--people-div-people-stamp-translate-from": "-207px", "--people-div-people-stamp-translate-from-2": "221px", "--people-div-people-stamp-rotate-to": "1.6deg", "--people-div-people-stamp-translate-from-m": "-7.5px", "--people-div-people-stamp-translate-from-2-m": "-110px" } as CSSProperties}>
                <div className="people__stamp m-stamp"><img style={{ background: "#404026" }} src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=480&q=60" alt="A glowing network over the Earth at night" width={480} height={600} loading="lazy" /></div>
                <h3 className="people__name m-text-6">Cloud &amp; delivery</h3>
                <p className="m-badge-2">Docker, AWS, CI/CD</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="method" data-8b-section="method" aria-labelledby="method-title">
          <div className="method__sheet l-sheet m-surface-4">
            <h2 className="method__title m-text-2" id="method-title">Where I&rsquo;ve built</h2>
            <p className="method__lead m-text-5">Three roles and a degree, one habit: own the feature from schema to production and keep it running.</p>
            <div className="method__thread" aria-hidden="true">
              <span className="method__seg method__seg--in"><svg viewBox="0 0 1 1" preserveAspectRatio="none"><path d="M0 0C0 .5 1 .5 1 1" vectorEffect="non-scaling-stroke" /></svg></span>
              <span className="method__seg method__seg--1"><svg viewBox="0 0 1 1" preserveAspectRatio="none"><path d="M0 0C0 .5 1 .5 1 1" vectorEffect="non-scaling-stroke" /></svg></span>
              <span className="method__seg method__seg--2"><svg viewBox="0 0 1 1" preserveAspectRatio="none"><path d="M0 0C0 .5 1 .5 1 1" vectorEffect="non-scaling-stroke" /></svg></span>
              <span className="method__seg method__seg--3"><svg viewBox="0 0 1 1" preserveAspectRatio="none"><path d="M0 0C0 .5 1 .5 1 1" vectorEffect="non-scaling-stroke" /></svg></span>
              <span className="method__seg method__seg--out"><svg viewBox="0 0 1 1" preserveAspectRatio="none"><path d="M0 0C0 .5 1 .5 1 1" vectorEffect="non-scaling-stroke" /></svg></span>
            </div>
            <ol className="method__slips" data-8b-items="" data-8b-fixed="4" style={{ "--n": 4 } as CSSProperties}>
              <li className="method__slip m-slip" style={{ "--method-tilt": "-7deg", "--method-shift": "-26px", "--i": 0 } as CSSProperties}>
                <span className="method__num m-badge-4" data-8b-motion="ink">2026 Now</span>
                <h3 className="m-text-6">Founder &amp; Full Stack Engineer Beyondpnl</h3>
                <p className="m-text">Designed and built a trading analytics SaaS for traders in India, Europe and the USA from scratch: architecture, REST APIs, authentication, database design, file uploads, performance and deployment.</p>
              </li>
              <li className="method__slip m-slip" style={{ "--method-tilt": "5deg", "--method-shift": "30px", "--i": 1 } as CSSProperties}>
                <span className="method__num m-badge-4" data-8b-motion="ink">2025 2026</span>
                <h3 className="m-text-6">Full Stack Developer eZpedal Rideshare</h3>
                <p className="m-text">Built the user backend for a ridesharing platform: phone OTP and JWT sessions, RabbitMQ transaction workflows, MQTT telemetry for IoT e-bikes and a real-time tracking dashboard.</p>
              </li>
              <li className="method__slip m-slip" style={{ "--method-tilt": "-5deg", "--method-shift": "-20px", "--i": 2 } as CSSProperties}>
                <span className="method__num m-badge-4" data-8b-motion="ink">2024 2025</span>
                <h3 className="m-text-6">Full Stack Developer Intern Rajyug IT Solutions</h3>
                <p className="m-text">Designed UI and built frontends, integrated NoSQL and SQL databases through backend APIs, and maintained React.js and Node.js applications with responsive interfaces.</p>
              </li>
              <li className="method__slip m-slip" style={{ "--method-tilt": "6deg", "--method-shift": "24px", "--i": 3 } as CSSProperties}>
                <span className="method__num m-badge-4" data-8b-motion="ink">2021 2024</span>
                <h3 className="m-text-6">B.E. Electronics &amp; Telecommunication SPPU</h3>
                <p className="m-text">Bachelor of Engineering, Savitribai Phule Pune University, Pune. 7.27 CGPA.</p>
              </li>
            </ol>
            <span className="method__ghost m-ghost-4" aria-hidden="true" data-8b-motion="press">Built</span>
          </div>
        </section>


        <section id="letters" data-8b-section="letters" aria-labelledby="letters-title">
          <div className="letters__head l-sheet">
            <h2 className="letters__title m-text-2" id="letters-title" data-8b-motion="settle" style={{ "--settle-rotate-from": "-5deg", "--settle-rotate-to": "0deg" } as CSSProperties} data-8b-enter="90%">Numbers from the work</h2>
            <p className="letters__lead m-text-5">A few outcomes from production systems, in the words of the metrics.</p>
          </div>
          <div className="letters__row" role="region" aria-label="Outcomes from production work" data-8b-motion="roll">
            <ul className="letters__track" data-8b-items="">
              {LETTERS.map((letter, i) => (
                <li key={i} className={`letters__item ${letter.surface}`}>
                  <p className="m-text">{letter.text}</p>
                  <p className="letters__sign"><span className="m-text-4">{letter.name}</span><span className="m-text-3">{letter.role}</span></p>
                </li>
              ))}
              {LETTERS.map((letter, i) => (
                <li key={`copy-${i}`} className={`letters__item is-copy ${letter.surface}`} aria-hidden="true" inert>
                  <p className="m-text">{letter.text}</p>
                  <p className="letters__sign"><span className="m-text-4">{letter.name}</span><span className="m-text-3">{letter.role}</span></p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="room" data-8b-section="room" aria-labelledby="room-title">
          <div className="room__sheet l-sheet m-surface-4">
            <h2 className="room__title m-text-2" id="room-title">Let&rsquo;s build something</h2>
            <p className="room__lead m-text-5">I&rsquo;m based in Pune and open to full-time, contract and freelance work, remote or on-site. Bring a problem; I&rsquo;ll bring the schema.</p>
            <div className="room__details m-slip" data-8b-motion="settle" style={{ "--settle-rotate-from": "-3.5deg", "--settle-rotate-to": "1.5deg" } as CSSProperties} data-8b-enter="90%">
              <p className="m-text-3">Availability</p>
              <p className="m-text">Open to roles and contracts<br />Pune, India &middot; Remote-friendly<br />Replies within a day</p>
              <a className="m-link" href="#contact">Write to me</a>
            </div>
          </div>
        </section>

        <section id="questions" data-8b-section="questions" aria-labelledby="questions-title">
          <div className="questions__sheet l-sheet m-surface-3">
            <div className="questions__head">
              <h2 className="questions__title m-text-2" id="questions-title">Questions</h2>
              <p className="m-text-5">The ones I hear on almost every first call.</p>
            </div>
            <div className="questions__list">
              <details className="questions__item"><summary className="questions__q"><span className="questions__label m-text-6">What&rsquo;s your core stack?</span><span className="questions__mark" aria-hidden="true"></span></summary><p className="questions__a m-text">Node.js and TypeScript on the backend, Next.js and React on the frontend, PostgreSQL and MongoDB for data, Redis for caching, Docker and AWS for deployment. I pick whatever fits the problem, not the other way round.</p></details>
              <details className="questions__item"><summary className="questions__q"><span className="questions__label m-text-6">Do you work on frontend too?</span><span className="questions__mark" aria-hidden="true"></span></summary><p className="questions__a m-text">Yes. I build responsive interfaces with React.js, Next.js, Tailwind CSS and Framer Motion, and I&rsquo;ve taken dashboards and CMS frontends from Figma to production.</p></details>
              <details className="questions__item"><summary className="questions__q"><span className="questions__label m-text-6">Have you worked with real-time systems?</span><span className="questions__mark" aria-hidden="true"></span></summary><p className="questions__a m-text">Yes. At eZpedal I integrated MQTT for live telemetry from IoT e-bikes, moved transaction workflows onto RabbitMQ, and built a tracking dashboard with sub-second updates for multiple vehicles.</p></details>
              <details className="questions__item"><summary className="questions__q"><span className="questions__label m-text-6">Are you open to remote roles?</span><span className="questions__mark" aria-hidden="true"></span></summary><p className="questions__a m-text">Yes remote, hybrid or on-site in Pune. I&rsquo;ve worked with distributed services and async communication throughout my current and previous roles.</p></details>
              <details className="questions__item"><summary className="questions__q"><span className="questions__label m-text-6">How do you use AI tools?</span><span className="questions__mark" aria-hidden="true"></span></summary><p className="questions__a m-text">Claude, Devin and Google Antigravity are part of my workflow, with a prompt action verification flow so generated code is reviewed and tested before it ships. They speed things up; they don&rsquo;t replace understanding the system.</p></details>
              <details className="questions__item"><summary className="questions__q"><span className="questions__label m-text-6">What are you working on now?</span><span className="questions__mark" aria-hidden="true"></span></summary><p className="questions__a m-text">BeyondPnl, a trading analytics SaaS for traders in India, Europe and the USA including international payment support, which is in progress.</p></details>
            </div>
            
          </div>
          
        </section>

<section id="fees" data-8b-section="fees" aria-labelledby="fees-title">
  <div className="fees__sheet l-sheet m-surface-2">
    <h2 className="fees__title m-text-2" id="fees-title">Ways to work together</h2>
    <p className="fees__lead m-text-5">
      Three ways I can help. Pick whichever fits, and we&rsquo;ll agree on details before I start.
    </p>
    <div className="fees__body">
      <ol className="fees__list" data-8b-items="">
        <li className="fees__item" data-8b-copies="1" data-8b-motion="mark" data-8b-enter="58% toggle">
          <h3 className="fees__name m-text-6">Full-time job</h3>
          <p className="fees__price">
            <span className="fees__amount">Open</span>
            <span className="fees__time m-text-3">Pune or remote</span>
          </p>
          <p className="m-text">
            I join your team as a full-time engineer and own features from backend to deploy.
          </p>
          <ul className="fees__inc">
            <li className="m-badge-2">Node.js + TypeScript</li>
            <li className="m-badge-3">Feature ownership</li>
          </ul>
        </li>
        <li className="fees__item" data-8b-copies="1" data-8b-motion="mark" data-8b-enter="58% toggle">
          <h3 className="fees__name m-text-6">Contract work</h3>
          <p className="fees__price">
            <span className="fees__amount">Open</span>
            <span className="fees__time m-text-3">3&ndash;6 months</span>
          </p>
          <p className="m-text">
            I join an existing codebase, clean it up, and ship the next set of features without breaking what works.
          </p>
          <ul className="fees__inc">
            <li className="m-badge-2">APIs &amp; microservices</li>
            <li className="m-badge-3">Real-time systems</li>
          </ul>
        </li>
        <li className="fees__item" data-8b-copies="1" data-8b-motion="mark" data-8b-enter="58% toggle">
          <h3 className="fees__name m-text-6">One-off project</h3>
          <p className="fees__price">
            <span className="fees__amount">Open</span>
            <span className="fees__time m-text-3">2&ndash;8 weeks</span>
          </p>
          <p className="m-text">
            I design, build, and ship a focused piece &mdash; an MVP, a dashboard, or an integration &mdash; and document it for your team.
          </p>
          <ul className="fees__inc">
            <li className="m-badge-2">End-to-end delivery</li>
            <li className="m-badge-3">Handoff with docs</li>
          </ul>
        </li>
      </ol>
    </div>
  </div>
</section>

<section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
  <div className="contact__sheet l-sheet m-surface-4">
    <div className="contact__head">
      <p
        className="contact__slip m-slip m-text-3"
        data-8b-motion="settle"
        style={{ "--settle-rotate-from": "-7deg", "--settle-rotate-to": "-2deg" } as CSSProperties}
        data-8b-enter="90%"
      >
        Replies within a day
      </p>
      <h2 className="contact__title m-text-2" id="contact-title">Get in touch</h2>
    </div>
    <p className="contact__lead m-text-5">
      Tell me what you&rsquo;re building or hiring for. I&rsquo;ll reply with how I can help and what it would take.
    </p>
    <div className="contact__table">
      <dl className="contact__rows">
        <div className="contact__row">
          <dt className="m-text-3">Email</dt>
          <dd>
            <a className="m-link" href="mailto:abhishekkank5@gmail.com">abhishekkank5@gmail.com</a>
            <CopyEmailButton email="abhishekkank5@gmail.com" doneLabel="Email address copied" />
          </dd>
        </div>
        <div className="contact__row">
          <dt className="m-text-3">Phone</dt>
          <dd><a className="m-link" href="tel:+917387517150">+91 73875 17150</a></dd>
        </div>
        <div className="contact__row">
          <dt className="m-text-3">Based in</dt>
          <dd className="m-text">Pune, Maharashtra, India</dd>
        </div>
      </dl>
      {/* <ContactForm dataSent="Thank you. Your note is with me and I will reply within a day." /> */}
    </div>
  </div>
</section>
      </main>

      <footer id="footer" data-8b-section="footer">
        <div className="footer__inner l-sheet">
          <div className="footer__cols">
            <div className="footer__brand">
              <p className="m-text-6">Abhishek Kank</p>
              <p className="m-text">Full stack developer in Pune, building production-grade web apps, APIs and real-time systems.</p>
            </div>
            <nav className="footer__nav" aria-label="Footer">
              <ul>
                <li><a className="m-link" href="#archives">Stack</a></li>
                <li><a className="m-link" href="#method">Experience</a></li>
                <li><a className="m-link" href="#folder">Projects</a></li>
                <li><a className="m-link" href="#case">Skills</a></li>
              </ul>
            </nav>
            <nav className="footer__nav" aria-label="More">
              <ul>
                <li><a className="m-link" href="#room">Availability</a></li>
                <li><a className="m-link" href="#questions">Questions</a></li>
                <li><a className="m-link" href="#fees">Work with me</a></li>
                <li><a className="m-link" href="#contact">Write to me</a></li>
              </ul>
            </nav>
          </div>
          <div className="footer__press" aria-hidden="true">
            <span className="footer__word">Hire</span>
            <span className="footer__light"></span>
          </div>
          <p className="footer__small m-text-3"><span>&copy; 2026 Abhishek Kank, Pune &middot; </span><span>Open to full-time, contract and freelance work</span></p>
        </div>
      </footer>
    </>
  );
}
