// import { Link, useParams } from 'react-router-dom';
// import { services } from './data';

// const serviceMeta = {
//   'web-development': ['Digital products', 'WEB'],
//   'software-development': ['Business systems', 'SYS'],
//   'mobile-app-development': ['Mobile', 'APP'],
//   'android-app-development': ['Mobile', 'AND'],
//   'ios-app-development': ['Mobile', 'IOS'],
//   'cloud-computing': ['Cloud & infrastructure', 'CLD'],
//   'ai-machine-learning': ['Intelligent tools', 'AI'],
//   'ui-ux-design': ['Design', 'UX'],
//   'ecommerce-development': ['Digital commerce', 'COM'],
//   'crm-erp-development': ['Business systems', 'BIZ'],
// };

// const serviceStages = [
//   ['01', 'Understand'],
//   ['02', 'Shape'],
//   ['03', 'Build'],
//   ['04', 'Support'],
// ];

// export const ServiceList = () => (
//   <ul className="service-list mx-auto grid w-full max-w-7xl list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
//     {services.map((s, index) => (
//       <li key={s.slug} className="service-card group rounded-2xl border bg-white p-6">
//         <Link className="service-card__link h-full text-ink no-underline" to={`/services/${s.slug}`}>
//           <div className="service-card__topline">
//             <span>{String(index + 1).padStart(2, '0')}</span>
//             <span>{serviceMeta[s.slug][0]}</span>
//           </div>
//           <span className="service-card__icon" aria-hidden="true">{serviceMeta[s.slug][1]}</span>
//           <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-teal">{s.name}</h3>
//           <p className="leading-relaxed text-slate-600">{s.summary}</p>
//           <span className="service-card__action inline-flex items-center gap-2 text-sm font-semibold text-teal">
//             Explore service <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
//           </span>
//         </Link>
//       </li>
//     ))}
//   </ul>
// );

// export const Services = () => (
//   <>
//     <section className="services-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">
//       <div className="services-hero__glow" aria-hidden="true" />
//       <div className="services-hero__grid relative z-10 mx-auto">
//         <div className="services-hero__intro">
//           <p className="home-kicker home-kicker--light">Our services</p>
//           <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
//             The right expertise to move your idea forward.
//           </h1>
//           <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
//             From a first sketch to systems ready to scale, bring the right design, development and technology together in one place.
//           </p>
//           <div className="mt-8 flex flex-wrap gap-3">
//             <Link className="home-button home-button--bright" to="/contact">Talk through your idea <span aria-hidden="true">&rarr;</span></Link>
//             <a className="home-button home-button--outline" href="#service-catalog">Explore services</a>
//           </div>
//         </div>

//         <aside className="services-overview" aria-label="Our approach">
//           <div className="services-overview__heading">
//             <span className="services-overview__pulse" aria-hidden="true" />
//             <p>One connected approach</p>
//           </div>
//           <h2>Good work starts with understanding what you need.</h2>
//           <ol className="services-overview__stages">
//             {serviceStages.map(([number, label]) => (
//               <li key={number}>
//                 <span>{number}</span>
//                 <strong>{label}</strong>
//               </li>
//             ))}
//           </ol>
//           <p className="services-overview__note">Clear steps. The right specialists. A solution built around your goals.</p>
//         </aside>
//       </div>
//       <div className="services-hero__footer relative z-10 mx-auto mt-14 max-w-7xl">
//         <span>10 specialist services</span>
//         <span aria-hidden="true" />
//         <span>One team, from planning to launch</span>
//       </div>
//     </section>

//     <section id="service-catalog" className="services-catalog space-y-9 px-[5%] py-16 md:py-24">
//       <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
//         <div className="max-w-2xl space-y-3">
//           <p className="home-kicker">Explore our expertise</p>
//           <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Find the right place to start.</h2>
//           <p className="leading-relaxed text-slate-600">Choose a service to see how it can support your product, your team or your next stage of growth.</p>
//         </div>
//         <span className="services-catalog__count"><strong>10</strong> areas of expertise</span>
//       </div>
//       <ServiceList />
//     </section>

//     <section className="px-[5%] pb-16 md:pb-24">
//       <div className="services-cta mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl px-7 py-10 md:flex-row md:items-center md:justify-between md:px-12 md:py-14">
//         <div className="max-w-2xl space-y-3">
//           <p className="home-kicker home-kicker--light">Not sure what you need?</p>
//           <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Let&apos;s find a practical way forward.</h2>
//           <p className="leading-relaxed text-white/75">Tell us what you are planning and we can discuss the right next step together.</p>
//         </div>
//         <Link className="home-button home-button--bright shrink-0" to="/contact">Start a conversation <span aria-hidden="true">&rarr;</span></Link>
//       </div>
//     </section>
//   </>
// );

// export function ServiceDetail() {
//   const { slug } = useParams();
//   const service = services.find(s => s.slug === slug);
//   if (!service) return (
//     <section className="space-y-5 px-[5%] py-16">
//       <h1 className="text-4xl font-bold">Service not found</h1>
//       <Link className="text-teal underline" to="/services">See all services</Link>
//     </section>
//   );
  
//   return (
//     <section className="px-[5%] py-16 md:py-20">
//       <div className="service-detail-card mx-auto max-w-7xl space-y-5 rounded-3xl bg-white p-8 md:p-12">
//         <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Service overview</p>
//         <h1 className="text-4xl font-bold tracking-tight">{service.name}</h1>
//         <p className="max-w-2xl text-lg leading-relaxed text-slate-600">{service.summary}</p>
//         <Link className="inline-flex rounded-lg bg-teal px-5 py-3 font-semibold text-white no-underline transition hover:bg-ink" to={`/quote?service=${encodeURIComponent(service.slug)}`}>Request a quote</Link>
//       </div>
//     </section>
//   );
// }




import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { services } from './data';

const serviceMeta = {
  'web-development': ['Digital products', 'WEB'],
  'software-development': ['Business systems', 'SYS'],
  'mobile-app-development': ['Mobile', 'APP'],
  'android-app-development': ['Mobile', 'AND'],
  'ios-app-development': ['Mobile', 'IOS'],
  'cloud-computing': ['Cloud & infrastructure', 'CLD'],
  'ai-machine-learning': ['Intelligent tools', 'AI'],
  'ui-ux-design': ['Design', 'UX'],
  'ecommerce-development': ['Digital commerce', 'COM'],
  'crm-erp-development': ['Business systems', 'BIZ'],
};

const serviceStages = [
  ['01', 'Understand'],
  ['02', 'Shape'],
  ['03', 'Build'],
  ['04', 'Support'],
];

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

const fadeIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7 },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

// Reusable scroll animation
function Reveal({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

// SERVICE LIST
export const ServiceList = () => (
  <motion.ul
    className="service-list mx-auto grid w-full max-w-7xl list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3"
    variants={stagger}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.08 }}
  >
    {services.map((s, index) => (
      <motion.li
        key={s.slug}
        className="service-card group rounded-2xl border bg-white p-6"
        variants={cardReveal}
        whileHover={{
          y: -12,
          scale: 1.025,
          transition: {
            duration: 0.3,
            ease: 'easeOut',
          },
        }}
        whileTap={{ scale: 0.98 }}
      >
        <Link
          className="service-card__link h-full text-ink no-underline"
          to={`/services/${s.slug}`}
        >
          <div className="service-card__topline">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span>{serviceMeta[s.slug][0]}</span>
          </div>

          <motion.span
            className="service-card__icon"
            aria-hidden="true"
            whileHover={{
              rotate: [0, -10, 10, 0],
              scale: 1.15,
            }}
            transition={{ duration: 0.45 }}
          >
            {serviceMeta[s.slug][1]}
          </motion.span>

          <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-teal">
            {s.name}
          </h3>

          <p className="leading-relaxed text-slate-600">
            {s.summary}
          </p>

          <span className="service-card__action inline-flex items-center gap-2 text-sm font-semibold text-teal">
            Explore service

            <motion.span
              aria-hidden="true"
              animate={{ x: 0 }}
              whileHover={{ x: 7 }}
              className="inline-block"
            >
              →
            </motion.span>
          </span>
        </Link>
      </motion.li>
    ))}
  </motion.ul>
);

// SERVICES PAGE
export const Services = () => (
  <>
    {/* HERO SECTION */}
    <section className="services-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">

      <motion.div
        className="services-hero__glow"
        aria-hidden="true"
        animate={{
          x: [0, 35, -25, 0],
          y: [0, -25, 30, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="services-hero__grid relative z-10 mx-auto"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <div className="services-hero__intro">

          <motion.p
            variants={fadeUp}
            className="home-kicker home-kicker--light"
          >
            Our services
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl"
          >
            The right expertise to move your idea forward.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            From a first sketch to systems ready to scale, bring the right design, development and technology together in one place.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              className="home-button home-button--bright"
              to="/contact"
            >
              Talk through your idea <span aria-hidden="true">&rarr;</span>
            </Link>

            <a
              className="home-button home-button--outline"
              href="#service-catalog"
            >
              Explore services
            </a>
          </motion.div>
        </div>

        {/* OVERVIEW CARD */}
        <motion.aside
          className="services-overview"
          variants={cardReveal}
          whileHover={{
            y: -8,
            transition: { duration: 0.3 },
          }}
          aria-label="Our approach"
        >
          <div className="services-overview__heading">
            <motion.span
              className="services-overview__pulse"
              aria-hidden="true"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />

            <p>One connected approach</p>
          </div>

          <h2>
            Good work starts with understanding what you need.
          </h2>

          <motion.ol
            className="services-overview__stages"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            {serviceStages.map(([number, label]) => (
              <motion.li
                key={number}
                variants={fadeUp}
                whileHover={{
                  x: 8,
                  transition: { duration: 0.2 },
                }}
              >
                <span>{number}</span>
                <strong>{label}</strong>
              </motion.li>
            ))}
          </motion.ol>

          <motion.p
            className="services-overview__note"
            variants={fadeUp}
          >
            Clear steps. The right specialists. A solution built around your goals.
          </motion.p>
        </motion.aside>
      </motion.div>

      {/* HERO FOOTER */}
      <Reveal className="services-hero__footer relative z-10 mx-auto mt-14 max-w-7xl">
        <span>10 specialist services</span>
        <motion.span
          aria-hidden="true"
          animate={{ scaleX: [1, 1.5, 1] }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
        <span>One team, from planning to launch</span>
      </Reveal>
    </section>

    {/* SERVICE CATALOG */}
    <section
      id="service-catalog"
      className="services-catalog space-y-9 px-[5%] py-16 md:py-24"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 md:flex-row md:items-end md:justify-between">

        <Reveal className="max-w-2xl space-y-3">
          <p className="home-kicker">Explore our expertise</p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Find the right place to start.
          </h2>

          <p className="leading-relaxed text-slate-600">
            Choose a service to see how it can support your product, your team or your next stage of growth.
          </p>
        </Reveal>

        <motion.span
          className="services-catalog__count"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <strong>10</strong> areas of expertise
        </motion.span>
      </div>

      <ServiceList />
    </section>

    {/* CTA SECTION */}
    <section className="px-[5%] pb-16 md:pb-24">

      <Reveal>
        <motion.div
          className="services-cta mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl px-7 py-10 md:flex-row md:items-center md:justify-between md:px-12 md:py-14"
          whileHover={{
            transition: { duration: 0.3 },
          }}
        >
          <div className="max-w-2xl space-y-3">

            <p className="home-kicker home-kicker--light">
              Not sure what you need?
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Let&apos;s find a practical way forward.
            </h2>

            <p className="leading-relaxed text-white/75">
              Tell us what you are planning and we can discuss the right next step together.
            </p>
          </div>

          <motion.div
            whileHover={{ scale: 1.06, x: 5 }}
            whileTap={{ scale: 0.96 }}
            className="shrink-0"
          >
            <Link
              className="home-button home-button--bright"
              to="/contact"
            >
              Start a conversation <span aria-hidden="true">&rarr;</span>
            </Link>
          </motion.div>
        </motion.div>
      </Reveal>
    </section>
  </>
);

// SERVICE DETAIL PAGE
export function ServiceDetail() {
  const { slug } = useParams();

  const service = services.find(s => s.slug === slug);

  if (!service) {
    return (
      <motion.section
        className="space-y-5 px-[5%] py-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl font-bold">
          Service not found
        </h1>

        <Link
          className="text-teal underline"
          to="/services"
        >
          See all services
        </Link>
      </motion.section>
    );
  }

  return (
    <section className="px-[5%] py-16 md:py-20">

      <motion.div
        className="service-detail-card mx-auto max-w-7xl space-y-5 rounded-3xl bg-white p-8 md:p-12"
        initial={{
          opacity: 0,
          y: 55,
          scale: 0.96,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut',
        }}
      >

        <motion.p
          className="text-xs font-semibold uppercase tracking-[0.2em] text-teal"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          Service overview
        </motion.p>

        <motion.h1
          className="text-4xl font-bold tracking-tight"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          {service.name}
        </motion.h1>

        <motion.p
          className="max-w-2xl text-lg leading-relaxed text-slate-600"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          {service.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex"
        >
          <Link
            className="inline-flex rounded-lg bg-teal px-5 py-3 font-semibold text-white no-underline transition hover:bg-ink"
            to={`/quote?service=${encodeURIComponent(service.slug)}`}
          >
            Request a quote
          </Link>
        </motion.div>

      </motion.div>
    </section>
  );
}
