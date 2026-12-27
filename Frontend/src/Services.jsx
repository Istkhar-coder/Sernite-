import { Link, useParams } from 'react-router-dom';
import { services } from './data';

export const ServiceList = () => (
  <ul className="mx-auto grid w-full max-w-7xl list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
    {services.map(s => (
      <li key={s.slug} className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-lg">
        <Link className="block h-full text-ink no-underline" to={`/services/${s.slug}`}>
          <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-teal">{s.name}</h3>
          <p className="leading-relaxed text-slate-600">{s.summary}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal">
            Explore service <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </li>
    ))}
  </ul>
);

export const Services = () => (
  <section className="space-y-8 px-[5%] py-16 md:py-20">
    <div className="mx-auto w-full max-w-7xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">What we can build</p>
      <h1 className="text-4xl font-bold tracking-tight">Our services</h1>
    </div>
    <ServiceList />
  </section>
);

export function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);
  if (!service) return (
    <section className="space-y-5 px-[5%] py-16">
      <h1 className="text-4xl font-bold">Service not found</h1>
      <Link className="text-teal underline" to="/services">See all services</Link>
    </section>
  );
  
  return (
    <section className="px-[5%] py-16 md:py-20">
      <div className="mx-auto max-w-7xl space-y-5 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200/70 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Service overview</p>
        <h1 className="text-4xl font-bold tracking-tight">{service.name}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-600">{service.summary}</p>
        <Link className="inline-flex rounded-lg bg-teal px-5 py-3 font-semibold text-white no-underline transition hover:bg-ink" to="/quote">Request a quote</Link>
      </div>
    </section>
  );
}
