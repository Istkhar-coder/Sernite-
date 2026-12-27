import { Link } from 'react-router-dom';
import { ServiceList } from './Services';

export default function Home() {
  return (
    <>
      <section className="hero-glow relative isolate overflow-hidden px-[5%] py-20 text-white md:py-28">
        <div className="relative z-10 mx-auto w-full max-w-7xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-mint">Sernite Technology Services</p>
          <h1 className="mb-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">Software that keeps your business moving</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-white/80">Sernite builds web, mobile and cloud solutions for startups and growing enterprises.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="rounded-lg bg-mint px-5 py-3 font-semibold text-ink no-underline shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-white" to="/quote">Request a quote</Link>
            <Link className="rounded-lg border border-white/40 px-5 py-3 font-semibold text-white no-underline transition hover:border-white hover:bg-white/10" to="/services">See our services</Link>
          </div>
        </div>
      </section>
      <section className="space-y-8 px-[5%] py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Our expertise</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">What we do</h2>
        </div>
        <ServiceList />
      </section>
      <section className="px-[5%] py-10 md:py-14">
        <div className="mx-auto max-w-7xl space-y-5 rounded-3xl bg-white px-6 py-10 shadow-sm ring-1 ring-slate-200/70 md:px-12 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">A partner from start to scale</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Why choose Sernite?</h2>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">One team handles design, development, deployment and support, so you have a single point of contact.</p>
          <Link className="inline-flex rounded-lg bg-teal px-5 py-3 font-semibold text-white no-underline shadow-sm transition hover:-translate-y-0.5 hover:bg-ink" to="/contact">Contact us</Link>
        </div>
      </section>
    </>
  );
}
