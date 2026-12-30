// import { Link } from 'react-router-dom';

// const values = [
//   ['01', 'Start with clarity', 'Understand the business need, define the scope and agree on practical next steps.'],
//   ['02', 'Build for reliability', 'Choose suitable architecture and test carefully so solutions are ready for real use.'],
//   ['03', 'Support beyond launch', 'Plan for deployment, maintenance and the changes that come as a business grows.'],
// ];

// const workflow = [
//   ['01', 'Discovery', 'Learn about your goals, users, constraints and current systems.'],
//   ['02', 'Architecture & UI', 'Shape the technical approach and user experience before implementation.'],
//   ['03', 'Build & QA', 'Develop in clear steps, review progress and test the solution.'],
//   ['04', 'Deploy & support', 'Prepare for release and provide support as the product evolves.'],
// ];

// export default function About() {
//   return (
//     <>
//       <section className="about-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">
//         <div className="about-hero__orb" aria-hidden="true" />
//         <div className="about-hero__grid relative z-10 mx-auto">
//           <div className="about-hero__intro">
//             <p className="home-kicker home-kicker--light">About Sernite</p>
//             <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
//               Technology services for your next stage of growth.
//             </h1>
//             <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
//               Sernite helps startups, enterprises and growing businesses plan, build and support digital products and IT solutions.
//             </p>
//             <div className="mt-8 flex flex-wrap gap-3">
//               <Link className="home-button home-button--bright" to="/services">Our services <span aria-hidden="true">&rarr;</span></Link>
//               <Link className="home-button home-button--outline" to="/contact">Contact us</Link>
//             </div>
//           </div>

//           <aside className="about-audience">
//             <p className="about-audience__label">Who we work with</p>
//             <h2>Different stages. Practical technology.</h2>
//             <ul>
//               <li><span>01</span> Startups shaping a new product</li>
//               <li><span>02</span> Growing businesses improving operations</li>
//               <li><span>03</span> Enterprises building digital capabilities</li>
//             </ul>
//             <div className="about-audience__tags">
//               <span>Web</span><span>Mobile</span><span>Cloud</span><span>Business systems</span>
//             </div>
//           </aside>
//         </div>
//       </section>

//       <section className="px-[5%] py-16 md:py-24">
//         <div className="about-story mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
//           <div className="space-y-4">
//             <p className="home-kicker">Our positioning</p>
//             <h2 className="text-3xl font-bold tracking-tight md:text-4xl">A technology partner from first idea through delivery.</h2>
//             <p className="text-lg leading-relaxed text-slate-600">
//               Whether the need is a customer-facing app, a business platform or cloud infrastructure, the work starts by understanding the problem and choosing a practical path forward.
//             </p>
//             <p className="leading-relaxed text-slate-600">
//               Sernite brings planning, design, engineering and support together so teams can move from requirements to a solution they can maintain and grow.
//             </p>
//           </div>
//           <div className="about-values">
//             {values.map(([number, title, description]) => (
//               <article className="about-value" key={number}>
//                 <span className="about-value__number">{number}</span>
//                 <div>
//                   <h3>{title}</h3>
//                   <p>{description}</p>
//                 </div>
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="about-purpose px-[5%] py-16 md:py-20">
//         <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
//           <article className="about-purpose__card">
//             <p className="home-kicker">Our mission</p>
//             <h2>Deliver useful technology with care and clarity.</h2>
//             <p>Turn business requirements into digital products and IT solutions through clear planning, careful engineering and dependable delivery.</p>
//           </article>
//           <article className="about-purpose__card">
//             <p className="home-kicker">Our vision</p>
//             <h2>Help businesses grow with technology they can rely on.</h2>
//             <p>Create software and IT foundations that organizations can understand, maintain and evolve as their needs change.</p>
//           </article>
//         </div>
//       </section>

//       <section className="px-[5%] py-16 md:py-24">
//         <div className="mx-auto max-w-7xl">
//           <div className="mb-10 max-w-2xl space-y-3">
//             <p className="home-kicker">How Sernite works</p>
//             <h2 className="text-3xl font-bold tracking-tight md:text-4xl">A clear route from discovery to ongoing support.</h2>
//             <p className="leading-relaxed text-slate-600">The process keeps decisions visible and delivery focused at every stage.</p>
//           </div>
//           <ol className="about-workflow">
//             {workflow.map(([number, title, description]) => (
//               <li className="about-workflow__step" key={number}>
//                 <span className="about-workflow__number">{number}</span>
//                 <h3>{title}</h3>
//                 <p>{description}</p>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </section>

//       <section className="px-[5%] pb-16 md:pb-24">
//         <div className="about-cta mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl px-7 py-10 md:px-12 md:py-14">
//           <div className="max-w-3xl space-y-3">
//             <p className="home-kicker home-kicker--light">Explore what we can do together</p>
//             <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">Looking for a clear next step?</h2>
//             <p className="leading-relaxed text-white/75">Explore our services, review project information or tell us what you are planning.</p>
//           </div>
//           <nav className="about-cta__links" aria-label="Explore Sernite">
//             <Link to="/services">Our Services <span aria-hidden="true">&rarr;</span></Link>
//             <Link to="/portfolio">Portfolio <span aria-hidden="true">&rarr;</span></Link>
//             <Link to="/case-studies">Case Studies <span aria-hidden="true">&rarr;</span></Link>
//             <Link to="/quote">Request a Quote <span aria-hidden="true">&rarr;</span></Link>
//             <Link to="/contact">Contact Us <span aria-hidden="true">&rarr;</span></Link>
//           </nav>
//         </div>
//       </section>
//     </>
//   );
// }



import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const values = [
  ['01', 'Start with clarity', 'Understand the business need, define the scope and agree on practical next steps.'],
  ['02', 'Build for reliability', 'Choose suitable architecture and test carefully so solutions are ready for real use.'],
  ['03', 'Support beyond launch', 'Plan for deployment, maintenance and the changes that come as a business grows.'],
];

const workflow = [
  ['01', 'Discovery', 'Learn about your goals, users, constraints and current systems.'],
  ['02', 'Architecture & UI', 'Shape the technical approach and user experience before implementation.'],
  ['03', 'Build & QA', 'Develop in clear steps, review progress and test the solution.'],
  ['04', 'Deploy & support', 'Prepare for release and provide support as the product evolves.'],
];

const fadeUp = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: 'easeOut' },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="about-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">

        <motion.div
          className="about-hero__orb"
          aria-hidden="true"
          animate={{
            x: [0, 35, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.12, 0.95, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="about-hero__grid relative z-10 mx-auto"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <div className="about-hero__intro">

            <motion.p variants={fadeUp} className="home-kicker home-kicker--light">
              About Sernite
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl"
            >
              Technology services for your next stage of growth.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
            >
              Sernite helps startups, enterprises and growing businesses plan, build and support digital products and IT solutions.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link className="home-button home-button--bright" to="/services">
                Our services <span aria-hidden="true">&rarr;</span>
              </Link>

              <Link className="home-button home-button--outline" to="/contact">
                Contact us
              </Link>
            </motion.div>
          </div>

          <motion.aside
            className="about-audience"
            variants={cardReveal}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
          >
            <p className="about-audience__label">Who we work with</p>
            <h2>Different stages. Practical technology.</h2>

            <motion.ul variants={stagger} initial="hidden" animate="visible">
              {[
                'Startups shaping a new product',
                'Growing businesses improving operations',
                'Enterprises building digital capabilities',
              ].map((item, index) => (
                <motion.li variants={fadeUp} key={item}>
                  <span>0{index + 1}</span> {item}
                </motion.li>
              ))}
            </motion.ul>

            <div className="about-audience__tags">
              {['Web', 'Mobile', 'Cloud', 'Business systems'].map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={{ scale: 1.1, y: -4 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.aside>
        </motion.div>
      </section>

      {/* POSITIONING SECTION */}
      <section className="px-[5%] py-16 md:py-24">
        <div className="about-story mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">

          <Reveal className="space-y-4">
            <p className="home-kicker">Our positioning</p>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              A technology partner from first idea through delivery.
            </h2>

            <p className="text-lg leading-relaxed text-slate-600">
              Whether the need is a customer-facing app, a business platform or cloud infrastructure, the work starts by understanding the problem and choosing a practical path forward.
            </p>

            <p className="leading-relaxed text-slate-600">
              Sernite brings planning, design, engineering and support together so teams can move from requirements to a solution they can maintain and grow.
            </p>
          </Reveal>

          <motion.div
            className="about-values"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {values.map(([number, title, description]) => (
              <motion.article
                className="about-value"
                key={number}
                variants={cardReveal}
                whileHover={{
                  x: 8,
                  transition: { duration: 0.25 },
                }}
              >
                <span className="about-value__number">{number}</span>

                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="about-purpose px-[5%] py-16 md:py-20">
        <motion.div
          className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {[
            {
              label: 'Our mission',
              title: 'Deliver useful technology with care and clarity.',
              description: 'Turn business requirements into digital products and IT solutions through clear planning, careful engineering and dependable delivery.',
            },
            {
              label: 'Our vision',
              title: 'Help businesses grow with technology they can rely on.',
              description: 'Create software and IT foundations that organizations can understand, maintain and evolve as their needs change.',
            },
          ].map((item) => (
            <motion.article
              className="about-purpose__card"
              key={item.label}
              variants={cardReveal}
              whileHover={{
                y: -10,
                transition: { duration: 0.3 },
              }}
            >
              <p className="home-kicker">{item.label}</p>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* WORKFLOW */}
      <section className="px-[5%] py-16 md:py-24">
        <div className="mx-auto max-w-7xl">

          <Reveal className="mb-10 max-w-2xl space-y-3">
            <p className="home-kicker">How Sernite works</p>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              A clear route from discovery to ongoing support.
            </h2>

            <p className="leading-relaxed text-slate-600">
              The process keeps decisions visible and delivery focused at every stage.
            </p>
          </Reveal>

          <motion.ol
            className="about-workflow"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {workflow.map(([number, title, description]) => (
              <motion.li
                className="about-workflow__step"
                key={number}
                variants={cardReveal}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25 },
                }}
              >
                <motion.span
                  className="about-workflow__number"
                  whileHover={{
                    scale: 1.2,
                    rotate: 360,
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {number}
                </motion.span>

                <h3>{title}</h3>
                <p>{description}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-[5%] pb-16 md:pb-24">

        <Reveal>
          <motion.div
            className="about-cta mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl px-7 py-10 md:px-12 md:py-14"
            whileHover={{
              transition: { duration: 0.3 },
            }}
          >
            <div className="max-w-3xl space-y-3">

              <p className="home-kicker home-kicker--light">
                Explore what we can do together
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                Looking for a clear next step?
              </h2>

              <p className="leading-relaxed text-white/75">
                Explore our services, review project information or tell us what you are planning.
              </p>
            </div>

            <motion.nav
              className="about-cta__links"
              aria-label="Explore Sernite"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                ['Our Services', '/services'],
                ['Portfolio', '/portfolio'],
                ['Case Studies', '/case-studies'],
                ['Request a Quote', '/quote'],
                ['Contact Us', '/contact'],
              ].map(([label, path]) => (
                <motion.div
                  key={path}
                  variants={fadeUp}
                  whileHover={{ x: 8 }}
                >
                  <Link to={path}>
                    {label}
                    <motion.span
                      aria-hidden="true"
                      whileHover={{ x: 6 }}
                    >
                      &rarr;
                    </motion.span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        </Reveal>
      </section>
    </>
  );
}
