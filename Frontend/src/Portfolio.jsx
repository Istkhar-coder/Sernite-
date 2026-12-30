import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioProjects } from './data';

const categories = [
  'All concepts',
  'Web & software',
  'Mobile',
  'Digital commerce',
];
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.95,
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

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const visibleProjects =
    activeCategory === categories[0]
      ? portfolioProjects
      : portfolioProjects.filter(
          project => project.category === activeCategory
        );

  return (
    <>
      <section className="portfolio-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">
        <motion.div
          className="portfolio-hero__orb"
          aria-hidden="true"
          animate={{
            x: [0, 35, -25, 0],
            y: [0, -30, 25, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="portfolio-hero__grid relative z-10 mx-auto"
          variants={stagger}
          initial="hidden"
          animate="visible">
          <div className="portfolio-hero__intro">
            <motion.p
              variants={fadeUp}
              className="home-kicker home-kicker--light">
              Portfolio
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Solutions shaped around business challenges.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              Explore how thoughtful software, mobile and commerce experiences can help make complex work simpler.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-3"
            >
              <motion.a
                className="home-button home-button--bright"
                href="#portfolio-projects"
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
              >
                Explore concepts <span aria-hidden="true">&rarr;</span>
              </motion.a>

              <motion.div
                whileHover={{ scale: 1.06, y: -3 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  className="home-button home-button--outline"
                  to="/contact"
                >
                  Discuss a project
                </Link>
              </motion.div>
            </motion.div>
          </div>
          <motion.aside
            className="portfolio-overview"
            variants={cardReveal}
            whileHover={{
              y: -9,
              transition: { duration: 0.3 },
            }}
            aria-label="How to read these portfolio concepts"
          >
            <p className="portfolio-overview__label">
              Beyond the screenshot
            </p>

            <h2>
              Start with the business need. Then show the solution.
            </h2>

            <motion.ol
              variants={stagger}
              initial="hidden"
              animate="visible"
            >
              {[
                ['01', 'Challenge'],
                ['02', 'Approach'],
                ['03', 'Capabilities'],
              ].map(([number, label]) => (
                <motion.li
                  key={number}
                  variants={fadeUp}
                  whileHover={{ x: 8 }}
                >
                  <span>{number}</span>
                  <strong>{label}</strong>
                </motion.li>
              ))}
            </motion.ol>
          </motion.aside>
        </motion.div>
        <motion.div
          className="portfolio-hero__footer relative z-10 mx-auto mt-14 max-w-7xl"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {[
            'Business context',
            'Solution thinking',
            'Technology choices',
          ].map((item, index) => (
            <motion.span
              key={item}
              variants={fadeUp}
            >
              {index !== 0 && <span aria-hidden="true" />}
              {item}
            </motion.span>
          ))}
        </motion.div>
      </section>
      <section
        id="portfolio-projects"
        className="portfolio-catalog space-y-8 px-[5%] py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="portfolio-disclosure"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span
              className="portfolio-disclosure__mark"
              aria-hidden="true"
            >
              i
            </span>
            <p>
              <strong>Illustrative concepts:</strong> These examples explain the kinds of business problems Sernite can work on. They are not claims of completed client projects.
            </p>
          </motion.div>
          <div className="portfolio-catalog__heading">

            <motion.div
              className="max-w-2xl space-y-3"
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.p
                variants={fadeUp}
                className="home-kicker"
              >
                Capability showcases
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="text-3xl font-bold tracking-tight md:text-4xl"
              >
                See the problem behind the product.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="leading-relaxed text-slate-600"
              >
                Each concept connects a business challenge to a practical solution direction, relevant capabilities and a possible technology stack.
              </motion.p>
            </motion.div>

            <motion.p
              className="portfolio-catalog__count"
              key={visibleProjects.length}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <strong>{visibleProjects.length}</strong>{' '}
              {visibleProjects.length === 1 ? 'concept' : 'concepts'}
            </motion.p>
          </div>
          <motion.div
            className="portfolio-filters"
            role="group"
            aria-label="Filter portfolio concepts"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {categories.map(category => (
              <motion.button
                aria-pressed={activeCategory === category}
                className={
                  activeCategory === category
                    ? 'portfolio-filter is-active'
                    : 'portfolio-filter'
                }
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}

                {activeCategory === category && (
                  <motion.span
                    layoutId="portfolio-active-filter"
                    className="portfolio-filter__indicator"
                    transition={{
                      type: 'spring',
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </motion.button>
            ))}
          </motion.div>
          <motion.ul
            className="portfolio-grid"
            layout
            aria-live="polite"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.li
                  key={project.slug}
                  layout
                  variants={cardReveal}
                  initial="hidden"
                  animate="visible"
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    y: 20,
                    transition: { duration: 0.2 },
                  }}
                  transition={{
                    layout: {
                      duration: 0.4,
                      ease: 'easeInOut',
                    },
                  }}
                >
                  <motion.article
                    className="portfolio-card"
                    whileHover={{
                      y: -10,
                      transition: { duration: 0.3 },
                    }}
                  >
                    <div
                      className={`portfolio-card__cover portfolio-card__cover--${project.visual}`}
                      aria-hidden="true"
                    >
                      <motion.span
                        className="portfolio-card__cover-label"
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        Illustrative concept
                      </motion.span>

                      <motion.strong
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </motion.strong>

                      <motion.div
                        className="portfolio-card__visual-mark"
                        animate={{
                          y: [0, -5, 0],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <i />
                        <i />
                        <i />
                        <i />
                      </motion.div>
                    </div>

                    {/* PROJECT CONTENT */}
                    <div className="portfolio-card__content">

                      <div className="portfolio-card__meta">
                        <span>{project.category}</span>
                        <span>{project.context}</span>
                      </div>

                      <h3>{project.title}</h3>

                      <div className="portfolio-card__story">
                        <div>
                          <p className="portfolio-card__label">
                            Business challenge
                          </p>
                          <p>{project.challenge}</p>
                        </div>

                        <div>
                          <p className="portfolio-card__label">
                            Solution direction
                          </p>
                          <p>{project.approach}</p>
                        </div>
                      </div>
                      <motion.div
                        className="portfolio-card__capabilities"
                        variants={stagger}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                      >
                        {project.capabilities.map(capability => (
                          <motion.span
                            key={capability}
                            variants={fadeUp}
                            whileHover={{
                              y: -3,
                              scale: 1.05,
                            }}
                          >
                            {capability}
                          </motion.span>
                        ))}
                      </motion.div>
                      <div className="portfolio-card__stack">
                        <span>Possible stack</span>

                        <div>
                          {project.stack.map(technology => (
                            <motion.span
                              key={technology}
                              whileHover={{
                                y: -4,
                                scale: 1.06,
                              }}
                            >
                              {technology}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                      <Link
                        className="portfolio-card__link"
                        to={`/services/${project.relatedService}`}
                      >
                        Related service

                        <motion.span
                          className="inline-block"
                          whileHover={{ x: 7 }}
                        >
                          &rarr;
                        </motion.span>
                      </Link>
                    </div>
                  </motion.article>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </section>
      <section className="px-[5%] pb-16 md:pb-24">

        <motion.div
          className="portfolio-cta mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl px-7 py-10 md:flex-row md:items-center md:justify-between md:px-12 md:py-14"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-2xl space-y-3">

            <motion.p
              className="home-kicker home-kicker--light"
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Have a similar challenge?
            </motion.p>

            <motion.h2
              className="text-3xl font-bold tracking-tight text-white md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              Let&apos;s shape the right solution for your business.
            </motion.h2>

            <motion.p
              className="leading-relaxed text-white/75"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Share what you are trying to solve and start a practical conversation with our team.
            </motion.p>
          </div>
          <motion.div
            className="shrink-0"
            whileHover={{ scale: 1.06, x: 5 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              className="home-button home-button--bright"
              to="/contact"
            >
              Start a conversation <span aria-hidden="true">&rarr;</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
