import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts } from './data';

const allTopics = 'All topics';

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
    transition: { staggerChildren: 0.14 },
  },
};

const cardReveal = {
  hidden: { opacity: 0, y: 45, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

function usePageMetadata(title, description) {
  useEffect(() => {
    const previousTitle = document.title;
    const existingDescription = document.querySelector('meta[name="description"]');
    const previousDescription = existingDescription ? existingDescription.content : null;
    const descriptionMeta = existingDescription || document.createElement('meta');

    if (!existingDescription) {
      descriptionMeta.name = 'description';
      document.head.append(descriptionMeta);
    }

    document.title = title;
    descriptionMeta.content = description;

    return () => {
      document.title = previousTitle;
      if (previousDescription === null) {
        descriptionMeta.remove();
      } else {
        descriptionMeta.content = previousDescription;
      }
    };
  }, [title, description]);
}

function getReadingTime(post) {
  const content = [
    post.title,
    post.excerpt,
    ...post.sections.flatMap(section => [
      section.heading,
      ...section.paragraphs,
      ...(section.bullets || []),
    ]),
  ].join(' ');

  return Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200));
}

function ArticleCard({ post, index }) {
  return (
    <motion.article
      className={`blog-card blog-card--${index % 3}`}
      variants={cardReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{
        y: -10,
        transition: { duration: 0.3 },
      }}
      layout
    >
      <div className="blog-card__visual" aria-hidden="true">
        <motion.span
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {post.category}
        </motion.span>

        <motion.strong
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {String(index + 1).padStart(2, '0')}
        </motion.strong>

        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <i /><i /><i />
        </motion.div>
      </div>

      <div className="blog-card__body">
        <div className="blog-card__meta">
          <span>{post.category}</span>
          <span>{getReadingTime(post)} min read</span>
        </div>

        <h3>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p>{post.excerpt}</p>

        <Link className="blog-card__link" to={`/blog/${post.slug}`}>
          Read the guide
          <motion.span
            className="inline-block"
            whileHover={{ x: 7 }}
          >
            &rarr;
          </motion.span>
        </Link>
      </div>
    </motion.article>
  );
}

export function BlogListing() {
  const [activeTopic, setActiveTopic] = useState(allTopics);
  const [search, setSearch] = useState('');

  const topics = [allTopics, ...new Set(blogPosts.map(post => post.category))];
  const normalizedSearch = search.trim().toLowerCase();

  const visiblePosts = blogPosts.filter(post => {
    const matchesTopic =
      activeTopic === allTopics || post.category === activeTopic;

    const searchableText = [
      post.title,
      post.excerpt,
      post.category,
      ...post.sections.flatMap(section => [
        section.heading,
        ...section.paragraphs,
      ]),
    ].join(' ').toLowerCase();

    return matchesTopic && searchableText.includes(normalizedSearch);
  });

  usePageMetadata(
    'Technology Insights & Guides | Sernite',
    'Practical guides from Sernite on application architecture, web security, and reliable digital product delivery.',
  );

  return (
    <>
      <section className="blog-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">

        <motion.div
          className="blog-hero__orb"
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
          className="blog-hero__grid relative z-10 mx-auto"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <div className="blog-hero__intro">

            <motion.p
              variants={fadeUp}
              className="home-kicker home-kicker--light"
            >
              Sernite Insights
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl"
            >
              Practical thinking for better technology decisions.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
            >
              Clear, useful guidance on planning, building and securing digital products for your business.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-8"
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              <a
                className="home-button home-button--bright"
                href="#blog-articles"
              >
                Browse the guides <span aria-hidden="true">&rarr;</span>
              </a>
            </motion.div>
          </div>

          <motion.aside
            className="blog-featured"
            variants={cardReveal}
            whileHover={{ y: -9 }}
          >
            <p className="blog-featured__label">
              Start with the fundamentals
            </p>

            <h2>{blogPosts[0].title}</h2>

            <p>{blogPosts[0].excerpt}</p>

            <Link to={`/blog/${blogPosts[0].slug}`}>
              Read the guide <span aria-hidden="true">&rarr;</span>
            </Link>
          </motion.aside>
        </motion.div>
      </section>

      <section
        id="blog-articles"
        className="blog-listing space-y-8 px-[5%] py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl">

          <motion.div
            className="blog-listing__heading"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              className="max-w-2xl space-y-3"
              variants={stagger}
            >
              <motion.p variants={fadeUp} className="home-kicker">
                Guides & perspectives
              </motion.p>

              <motion.h2
                variants={fadeUp}
                className="text-3xl font-bold tracking-tight md:text-4xl"
              >
                Useful answers, without the noise.
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="leading-relaxed text-slate-600"
              >
                Explore practical articles written to help teams make informed product and engineering decisions.
              </motion.p>
            </motion.div>

            <motion.label
              className="blog-search"
              variants={fadeUp}
              whileHover={{ y: -3 }}
            >
              <span>Search articles</span>

              <input
                type="search"
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Try “security” or “MERN”"
              />
            </motion.label>
          </motion.div>

          <motion.div
            className="blog-topics"
            role="group"
            aria-label="Filter articles by topic"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {topics.map(topic => (
              <motion.button
                aria-pressed={activeTopic === topic}
                className={
                  activeTopic === topic
                    ? 'blog-topic is-active'
                    : 'blog-topic'
                }
                key={topic}
                onClick={() => setActiveTopic(topic)}
                type="button"
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
              >
                {topic}

                {activeTopic === topic && (
                  <motion.span
                    layoutId="blog-active-topic"
                    className="blog-topic__indicator"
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

          <motion.p
            className="blog-results"
            key={visiblePosts.length}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            aria-live="polite"
          >
            {visiblePosts.length} {visiblePosts.length === 1 ? 'guide' : 'guides'}
          </motion.p>

          <AnimatePresence mode="wait">
            {visiblePosts.length > 0 ? (
              <motion.div
                key={`${activeTopic}-${normalizedSearch}`}
                className="blog-grid"
                variants={stagger}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
              >
                {visiblePosts.map((post, index) => (
                  <ArticleCard
                    index={index}
                    key={post.slug}
                    post={post}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="blog-empty"
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
              >
                <h3>No matching guides yet</h3>
                <p>Try a different search or choose another topic.</p>

                <motion.button
                  className="blog-topic is-active"
                  onClick={() => {
                    setSearch('');
                    setActiveTopic(allTopics);
                  }}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Clear filters
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="px-[5%] pb-16 md:pb-24">
        <motion.div
          className="blog-cta mx-auto flex max-w-7xl flex-col gap-8 rounded-3xl px-7 py-10 md:flex-row md:items-center md:justify-between md:px-12 md:py-14"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-2xl space-y-3">
            <motion.p variants={fadeUp} className="home-kicker home-kicker--light">
              Putting an idea into practice?
            </motion.p>

            <motion.h2
              className="text-3xl font-bold tracking-tight text-white md:text-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
            >
              Let&apos;s talk through your next step.
            </motion.h2>

            <motion.p
              className="leading-relaxed text-white/75"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Share the challenge you are working on and we can explore a practical direction together.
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
              Talk to our team <span aria-hidden="true">&rarr;</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}

export function BlogDetails() {
  const { slug } = useParams();

  const post = blogPosts.find(article => article.slug === slug);

  usePageMetadata(
    post ? `${post.title} | Sernite Insights` : 'Article not found | Sernite Insights',
    post ? post.description : 'The requested Sernite article could not be found.',
  );

  if (!post) {
    return (
      <motion.section
        className="space-y-5 px-[5%] py-16 md:py-24"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="home-kicker">Sernite Insights</p>

        <h1 className="text-4xl font-bold tracking-tight">
          Article not found
        </h1>

        <p className="max-w-xl leading-relaxed text-slate-600">
          This guide may have moved. Browse the latest articles to find a useful starting point.
        </p>

        <Link className="home-text-link" to="/blog">
          Back to all articles <span aria-hidden="true">&rarr;</span>
        </Link>
      </motion.section>
    );
  }

  const readingTime = getReadingTime(post);

  const relatedPosts = blogPosts
    .filter(article => article.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <section className="blog-article-hero px-[5%] py-12 md:py-16">
        <div className="mx-auto max-w-5xl">

          <motion.nav
            className="blog-breadcrumbs"
            aria-label="Breadcrumb"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/blog">Insights</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.category}</span>
          </motion.nav>

          <motion.div
            className="blog-article-hero__content"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.p variants={fadeUp} className="home-kicker">
              {post.category} <span aria-hidden="true">·</span> {readingTime} min read
            </motion.p>

            <motion.h1 variants={fadeUp}>
              {post.title}
            </motion.h1>

            <motion.p variants={fadeUp}>
              {post.excerpt}
            </motion.p>

            <motion.span
              className="blog-article-hero__byline"
              variants={fadeUp}
            >
              A practical guide from Sernite Insights
            </motion.span>
          </motion.div>
        </div>
      </section>

      <section className="px-[5%] pb-16 md:pb-24">
        <div className="blog-detail__layout mx-auto max-w-7xl">

          <motion.article
            className="blog-article"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className="blog-article__intro"
              variants={fadeUp}
            >
              {post.excerpt}
            </motion.p>

            {post.sections.map((section, index) => (
              <motion.section
                id={section.slug}
                key={section.slug}
                variants={fadeUp}
                viewport={{ once: true, amount: 0.15 }}
                initial="hidden"
                whileInView="visible"
              >
                <h2>{section.heading}</h2>

                {section.paragraphs.map(paragraph => (
                  <p key={paragraph}>{paragraph}</p>
                ))}

                {section.bullets && (
                  <ul>
                    {section.bullets.map(bullet => (
                      <motion.li
                        key={bullet}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                      >
                        {bullet}
                      </motion.li>
                    ))}
                  </ul>
                )}
              </motion.section>
            ))}

            <motion.aside
              className="blog-article__cta"
              variants={cardReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
            >
              <p className="home-kicker">
                Need help applying this?
              </p>

              <h2>
                Make the next decision with a clear plan.
              </h2>

              <p>
                Tell us about your goals and constraints. We can help you explore a suitable approach.
              </p>

              <motion.div
                className="inline-flex"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link
                  className="home-button home-button--bright"
                  to="/contact"
                >
                  Discuss your project <span aria-hidden="true">&rarr;</span>
                </Link>
              </motion.div>
            </motion.aside>
          </motion.article>

          <motion.aside
            className="blog-sidebar"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
          >
            <motion.nav
              className="blog-toc"
              aria-label="On this page"
              whileHover={{ y: -4 }}
            >
              <h2>In this guide</h2>

              <ol>
                {post.sections.map(section => (
                  <motion.li
                    key={section.slug}
                    whileHover={{ x: 5 }}
                  >
                    <a href={`#${section.slug}`}>
                      {section.heading}
                    </a>
                  </motion.li>
                ))}
              </ol>
            </motion.nav>

            <motion.div
              className="blog-sidebar__service"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >
              <p className="home-kicker">Related service</p>

              <h2>Explore how we can help.</h2>

              <Link to={`/services/${post.relatedService}`}>
                View service <span aria-hidden="true">&rarr;</span>
              </Link>
            </motion.div>
          </motion.aside>
        </div>
      </section>

      <section className="blog-related px-[5%] py-16 md:py-20">
        <div className="mx-auto max-w-7xl">

          <motion.div
            className="mb-8 flex flex-wrap items-end justify-between gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <p className="home-kicker">Keep exploring</p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Related guides
              </h2>
            </div>

            <Link className="home-text-link" to="/blog">
              All insights <span aria-hidden="true">&rarr;</span>
            </Link>
          </motion.div>

          <motion.div
            className="blog-related__grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {relatedPosts.map((relatedPost, index) => (
              <ArticleCard
                index={index}
                key={relatedPost.slug}
                post={relatedPost}
              />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
