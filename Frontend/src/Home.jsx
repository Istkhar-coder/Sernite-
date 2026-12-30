import { Link } from 'react-router-dom';
import { services } from './data';
import AssistantWidget from './AssistantWidget';

const principles = [
  ['01', 'Built around you', 'We start with your goals and shape the right solution for the way your business works.'],
  ['02', 'Made to work together', 'Design, development and delivery stay connected from the first conversation to launch.'],
  ['03', 'Ready for what is next', 'Flexible foundations help your product adapt as your team and needs grow.'],
];

const steps = [
  ['01', 'Discover', 'We learn about your goals, users and the challenges you want to solve.'],
  ['02', 'Shape', 'Together, we turn the idea into a practical plan and clear priorities.'],
  ['03', 'Build', 'We design and develop in focused steps, sharing progress as we go.'],
  ['04', 'Launch & grow', 'We help you launch, learn from real use and plan what comes next.'],
];

export default function Home() {
  return (
    <>
      <section className="home-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">
        <div className="home-hero__orb home-hero__orb--one" aria-hidden="true" />
        <div className="home-hero__orb home-hero__orb--two" aria-hidden="true" />
        <div className="home-hero__graph" aria-hidden="true">
          <div className="home-hero__graph-grid" />
          <svg viewBox="0 0 1600 850" preserveAspectRatio="none">
            <defs>
              <linearGradient id="heroGraphFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#79e3c2" stopOpacity=".24" />
                <stop offset="100%" stopColor="#79e3c2" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M-20 690 C120 710 160 560 320 590 S520 635 650 500 S850 555 980 420 S1160 445 1300 300 S1450 355 1620 140 L1620 850 L-20 850 Z" fill="url(#heroGraphFill)" />
            <path className="home-chart__line" pathLength="1000" d="M-20 690 C120 710 160 560 320 590 S520 635 650 500 S850 555 980 420 S1160 445 1300 300 S1450 355 1620 140" fill="none" stroke="#79e3c2" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            <path className="home-chart__trace" pathLength="1000" d="M-20 690 C120 710 160 560 320 590 S520 635 650 500 S850 555 980 420 S1160 445 1300 300 S1450 355 1620 140" fill="none" stroke="#e1fff3" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <circle className="home-chart__point-ring" cx="1300" cy="300" r="15" fill="none" stroke="#baf7dd" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <circle className="home-chart__point" cx="1300" cy="300" r="5" fill="#102c3a" stroke="#baf7dd" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="home-enter">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-mint">
              <span className="home-live-dot" aria-hidden="true" />
              Sernite Technology Services
            </p>
            <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight md:text-6xl">
              Digital that moves <span className="home-highlight">you forward.</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/75 md:text-xl">
              From a first idea to a solution ready to scale, we build thoughtful web, mobile and cloud experiences for your business.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link className="home-button home-button--bright" to="/contact">Let&apos;s talk <span aria-hidden="true">&rarr;</span></Link>
              <Link className="home-button home-button--outline" to="/services">Explore our services</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              <span><strong className="text-white">10</strong> specialist services</span>
              <span><strong className="text-white">One</strong> connected team</span>
              <span><strong className="text-white">Your</strong> goals at the center</span>
            </div>
          </div>

          <div className="home-dashboard home-dashboard-enter" role="img" aria-label="Illustration of a connected digital project workspace">
            <div className="home-dashboard__top">
              <div>
                <span className="home-dashboard__eyebrow">PROJECT OVERVIEW</span>
                <h2>Make room to grow</h2>
              </div>
              <span className="home-dashboard__badge"><span /> In progress</span>
            </div>
            <div className="home-dashboard__flow">
              <div className="home-dashboard__flow-head">
                <span>One idea. Many possibilities.</span>
                <span>01 — 04</span>
              </div>
              <div className="home-dashboard__labels">
                <span>IDEA</span><span>DESIGN</span><span>BUILD</span><span>GROW</span>
              </div>
              <div className="home-dashboard__track"><span /></div>
            </div>
            <div className="home-dashboard__bottom">
              <div className="home-dashboard__stack" aria-hidden="true"><span>W</span><span>A</span><span>C</span></div>
              <p><strong>A connected approach</strong><span>Web · Mobile · Cloud</span></p>
              <span className="home-dashboard__arrow" aria-hidden="true">&rarr;</span>
            </div>
            <div className="home-float-card home-float-card--top"><span className="home-float-card__icon">+</span><span>Thoughtful<br />by design</span></div>
            <div className="home-float-card home-float-card--bottom"><span className="home-float-card__spark">&bull;</span><span>Built for<br />what&apos;s next</span></div>
          </div>
        </div>
        <div className="home-hero__bottom relative z-10 mx-auto mt-16 max-w-7xl" aria-hidden="true">
          <span>IDEAS INTO IMPACT</span><span className="home-hero__line" /><span>SCROLL TO EXPLORE</span>
        </div>
      </section>

      <section className="home-services space-y-8 px-[5%] py-16 md:py-24">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="home-kicker">Our expertise</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">The right tools for your next chapter.</h2>
            <p className="max-w-2xl leading-relaxed text-slate-600">Good technology should make work simpler and possibilities bigger. Find the expertise to bring your next move to life.</p>
          </div>
          <Link className="home-text-link shrink-0" to="/services">All services <span aria-hidden="true">&rarr;</span></Link>
        </div>
        <div className="home-orbit__stage">
          <div className="home-orbit__rings" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="home-orbit__sun">
            <span className="home-orbit__sun-mark" aria-hidden="true">S</span>
            <strong>Sernite</strong>
            <span>Technology services</span>
          </div>
          <ul className="home-orbit__track" aria-label="Sernite services">
            {services.map((service, index) => (
              <li
                className="home-orbit__item"
                key={service.slug}
                style={{ '--orbit-angle': `${(index * 360) / services.length}deg` }}
              >
                <Link
                  className="home-orbit__card"
                  to={`/services/${service.slug}`}
                  aria-label={`${service.name}: ${service.summary}`}
                >
                  <span className="home-orbit__number">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{service.name}</strong>
                  <span className="home-orbit__summary">{service.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-difference px-[5%] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="space-y-5">
            <p className="home-kicker home-kicker--light">A partner from start to scale</p>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">Technology should feel like a head start.</h2>
            <p className="max-w-xl text-lg leading-relaxed text-white/70">A great digital solution is more than code. It takes a clear understanding of your business, careful execution and a team that stays with you as things change.</p>
            <Link className="home-button home-button--bright mt-2" to="/about">Get to know us <span aria-hidden="true">&rarr;</span></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {principles.map(([number, title, description], index) => (
              <article className={`home-principle ${index === 2 ? 'sm:col-span-2' : ''}`} key={number}>
                <span className="home-principle__number">{number}</span>
                <div><h3>{title}</h3><p>{description}</p></div>
                <span className="home-principle__mark" aria-hidden="true">&rarr;</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="px-[5%] py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl space-y-3">
            <p className="home-kicker">A clear path forward</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">From first conversation to what&apos;s next.</h2>
            <p className="leading-relaxed text-slate-600">No mystery, no unnecessary complexity. Just thoughtful steps and a team working alongside you.</p>
          </div>
          <ol className="home-steps">
            {steps.map(([number, title, description]) => (
              <li className="home-step" key={number}>
                <span className="home-step__number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-[5%] pb-16 md:pb-24">
        <div className="home-cta mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-3xl px-7 py-10 md:flex-row md:items-center md:px-12 md:py-14">
          <div className="max-w-2xl space-y-3">
            <p className="home-kicker home-kicker--light">Your next idea starts here</p>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Let&apos;s make something meaningful.</h2>
            <p className="leading-relaxed text-white/75">Tell us what you&apos;re working toward. We&apos;ll help you find a smart way to get there.</p>
          </div>
          <Link className="home-button home-button--bright shrink-0" to="/contact">Start a conversation <span aria-hidden="true">&rarr;</span></Link>
        </div>
      </section>
      <AssistantWidget />
    </>
  );
}
