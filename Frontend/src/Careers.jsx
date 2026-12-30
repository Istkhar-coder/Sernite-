
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { futureCareerRoles } from './data';

const hiringSteps = [
  ['01', 'Application', 'Share your experience, interests, and the kind of work you want to do.'],
  ['02', 'Initial review', 'We review relevant experience and follow up when there is a suitable opportunity.'],
  ['03', 'Role conversation', 'A role-relevant technical discussion or practical exercise, plus time to meet the team.'],
  ['04', 'Decision', 'We share next steps clearly; an offer is made only when there is a suitable open role.'],
];

const MAX_RESUME_SIZE = 5 * 1024 * 1024;
const allowedResume = /\.(pdf|doc|docx)$/i;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.96,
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

export default function Careers() {
  const [interest, setInterest] = useState('Talent Pool / General Interest');
  const [feedback, setFeedback] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);

    const formData = new FormData(event.currentTarget);
    const resume = formData.get('resume');

    if (resume instanceof File && resume.size > 0) {
      if (!allowedResume.test(resume.name)) {
        setFeedback({ type: 'error', message: 'Please choose a PDF, DOC, or DOCX resume.' });
        return;
      }

      if (resume.size > MAX_RESUME_SIZE) {
        setFeedback({ type: 'error', message: 'The resume must be 5 MB or smaller.' });
        return;
      }
    }

    setFeedback({
      type: 'demo',
      message: 'The form passed local checks, but this demo is not connected to an application service. Nothing—including your resume—has been sent or saved.',
    });
  }

  return (
    <>
      <section className="careers-hero relative isolate overflow-hidden px-[5%] py-16 text-white md:py-24">
        <motion.div
          className="careers-hero__orb"
          aria-hidden="true"
          animate={{
            y: [0, -25, 0],
            x: [0, 15, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        <motion.div
          className="careers-hero__grid relative z-10 mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="careers-hero__intro" variants={fadeUp}>
            <p className="home-kicker home-kicker--light">Careers at Sernite</p>

            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              Build thoughtfully. Keep learning. Own the work.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">
              We want to grow a team that shares knowledge, takes responsibility, and cares about clean, dependable engineering.
            </p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              variants={fadeUp}
            >
              <motion.a
                className="home-button home-button--bright"
                href="#career-application"
                whileHover={{ scale: 1.06, y: -4 }}
                whileTap={{ scale: 0.96 }}
              >
                Join the talent pool <span aria-hidden="true">&rarr;</span>
              </motion.a>

              <motion.div
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.96 }}
              >
                <Link className="home-button home-button--outline" to="/contact">
                  Ask us a question
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.aside
            className="careers-culture"
            aria-label="How we work"
            variants={fadeUp}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <p className="careers-culture__label">How we work</p>
            <h2>Good teams make room for good work.</h2>

            <ul>
              {[
                'Learn openly and share what you know',
                'Take ownership from idea to delivery',
                'Prefer clear, maintainable engineering',
              ].map((item, index) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.2 }}
                >
                  <span>0{index + 1}</span> {item}
                </motion.li>
              ))}
            </ul>

            <p>
              Remote or hybrid arrangements may be considered depending on the role and team needs.
            </p>
          </motion.aside>
        </motion.div>
      </section>

      <section className="career-roles px-[5%] py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="career-roles__intro"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div className="max-w-2xl space-y-3" variants={fadeUp}>
              <p className="home-kicker">Future hiring direction</p>

              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Roles we may build toward.
              </h2>

              <p className="leading-relaxed text-slate-600">
                These cards describe illustrative future roles, not current vacancies. Join the talent pool to share what you are interested in.
              </p>
            </motion.div>

            <motion.span
              className="career-status career-status--notice"
              variants={fadeUp}
              whileHover={{ scale: 1.05 }}
            >
              No active vacancies announced
            </motion.span>
          </motion.div>

          <motion.div
            className="career-role-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {futureCareerRoles.map(role => (
              <motion.article
                className="career-role-card"
                key={role.title}
                variants={cardVariants}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.3 },
                }}
              >
                <div className="career-role-card__top">
                  <span className="career-role-card__department">
                    {role.department}
                  </span>

                  <span className="career-status">{role.status}</span>
                </div>

                <h3>{role.title}</h3>

                <dl className="career-role-card__details">
                  <div>
                    <dt>Work mode</dt>
                    <dd>{role.workMode}</dd>
                  </div>

                  <div>
                    <dt>Experience</dt>
                    <dd>{role.experience}</dd>
                  </div>
                </dl>

                <h4>What this role may focus on</h4>

                <ul>
                  {role.responsibilities.map(responsibility => (
                    <li key={responsibility}>{responsibility}</li>
                  ))}
                </ul>

                <motion.a
                  href="#career-application"
                  onClick={() => setInterest(role.title)}
                  whileHover={{ x: 6 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Register interest <span aria-hidden="true">&rarr;</span>
                </motion.a>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="careers-process px-[5%] py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="mb-9 max-w-2xl space-y-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p className="home-kicker" variants={fadeUp}>
              A considered process
            </motion.p>

            <motion.h2
              className="text-3xl font-bold tracking-tight md:text-4xl"
              variants={fadeUp}
            >
              Clear steps, respectful conversations.
            </motion.h2>

            <motion.p
              className="leading-relaxed text-slate-600"
              variants={fadeUp}
            >
              When a suitable role opens, we aim to make the process relevant to the work and clear at each stage.
            </motion.p>
          </motion.div>

          <motion.ol
            className="careers-process__steps"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {hiringSteps.map(([number, title, description]) => (
              <motion.li
                key={number}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.25 },
                }}
              >
                <motion.span
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  transition={{ duration: 0.25 }}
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

      <section
        id="career-application"
        className="career-application px-[5%] py-16 md:py-24"
      >
        <motion.div
          className="career-application__layout mx-auto max-w-7xl"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div
            className="career-application__intro"
            variants={fadeUp}
          >
            <p className="home-kicker">Join the talent pool</p>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Tell us what you would like to work on.
            </h2>

            <p className="mt-4 leading-relaxed text-slate-600">
              If a future opportunity matches your interests, the details below can help start a conversation.
            </p>

            <motion.div
              className="career-application__notice"
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
            >
              <strong>Demo form only</strong>
              <p>
                This page is not connected to a secure application API. Submitting will not send or store your details or resume.
              </p>
            </motion.div>
          </motion.div>

          <motion.form
            className="career-form"
            onSubmit={handleSubmit}
            variants={fadeUp}
          >
            <motion.div
              className="career-form__grid"
              variants={containerVariants}
            >
              <motion.label variants={fadeUp}>
                <span>Full name <b aria-hidden="true">*</b></span>
                <input autoComplete="name" name="name" required />
              </motion.label>

              <motion.label variants={fadeUp}>
                <span>Email <b aria-hidden="true">*</b></span>
                <input autoComplete="email" name="email" required type="email" />
              </motion.label>

              <motion.label variants={fadeUp}>
                <span>Phone <small>Optional</small></span>
                <input autoComplete="tel" name="phone" type="tel" />
              </motion.label>

              <motion.label variants={fadeUp}>
                <span>Role or interest <b aria-hidden="true">*</b></span>
                <select
                  name="interest"
                  onChange={event => setInterest(event.target.value)}
                  required
                  value={interest}
                >
                  <option>Talent Pool / General Interest</option>
                  {futureCareerRoles.map(role => (
                    <option key={role.title}>{role.title}</option>
                  ))}
                </select>
              </motion.label>

              <motion.label className="career-form__wide" variants={fadeUp}>
                <span>Portfolio or GitHub link <small>Optional</small></span>
                <input name="portfolio" placeholder="https://" type="url" />
              </motion.label>

              <motion.label className="career-form__wide" variants={fadeUp}>
                <span>
                  Resume <small>Optional · PDF, DOC, or DOCX · 5 MB max</small>
                </span>
                <input accept=".pdf,.doc,.docx" name="resume" type="file" />
              </motion.label>

              <motion.label className="career-form__wide" variants={fadeUp}>
                <span>Short note <small>Optional · 500 characters max</small></span>
                <textarea
                  maxLength={500}
                  name="note"
                  rows={4}
                  placeholder="What kind of problems would you like to work on?"
                />
              </motion.label>
            </motion.div>

            <motion.button
              className="home-button home-button--bright"
              type="submit"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              Review my details <span aria-hidden="true">&rarr;</span>
            </motion.button>

            {feedback && (
              <motion.p
                className={`career-form__feedback career-form__feedback--${feedback.type}`}
                role={feedback.type === 'error' ? 'alert' : 'status'}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                {feedback.message}
              </motion.p>
            )}
          </motion.form>
        </motion.div>
      </section>
    </>
  );
}
