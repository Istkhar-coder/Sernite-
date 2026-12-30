import { useState } from 'react';
import { Link } from 'react-router-dom';
import { createInquiry } from './features/inquiries/services/inquiryApi';

const empty = { name: '', email: '', phone: '', subject: '', message: '' };

const nextSteps = [
  ['01', 'Share the context', 'Tell us what you are trying to build or improve.'],
  ['02', 'We review the details', 'The team can understand your goals and constraints.'],
  ['03', 'Discuss a direction', 'Explore practical next steps for your project.'],
];

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  async function submit(event) {
    event.preventDefault();
    setStatus('loading');
    setFeedback('');

    try {
      await createInquiry(form);
      setForm(empty);
      setStatus('success');
      setFeedback('Your message was sent. Thank you for getting in touch.');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message);
    }
  }

  function updateForm(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setFeedback('');
    }
  }

  return (
    <section className="contact-page px-[5%] py-14 md:py-20">
      <div className="contact-page__layout mx-auto max-w-7xl">
        <div className="contact-page__intro">
          <p className="home-kicker">Let&apos;s work together</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">Tell us what you&apos;re looking to solve.</h1>
          <p className="contact-page__lead">Share a little about your goals, your users, or the challenge in front of your team. We&apos;ll use the context to start a useful conversation.</p>

          <div className="contact-next-steps">
            <p className="contact-next-steps__label">What happens next</p>
            <ol>
              {nextSteps.map(([number, title, description]) => (
                <li key={number}>
                  <span>{number}</span>
                  <div><strong>{title}</strong><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>

          <nav className="contact-page__links" aria-label="Explore Sernite">
            <Link to="/services">Explore services <span aria-hidden="true">&rarr;</span></Link>
            <Link to="/portfolio">View portfolio concepts <span aria-hidden="true">&rarr;</span></Link>
          </nav>
        </div>

        <form className="contact-form contact-page__form" onSubmit={submit}>
          <div className="contact-form__heading">
            <p className="home-kicker">Project enquiry</p>
            <h2>Start a conversation</h2>
            <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
          </div>

          <div className="contact-form__grid">
            <label>
              <span>Name <b aria-hidden="true">*</b></span>
              <input autoComplete="name" name="name" onChange={updateForm} required value={form.name} />
            </label>
            <label>
              <span>Email <b aria-hidden="true">*</b></span>
              <input autoComplete="email" name="email" onChange={updateForm} required type="email" value={form.email} />
            </label>
            <label>
              <span>Phone <b aria-hidden="true">*</b></span>
              <input autoComplete="tel" name="phone" onChange={updateForm} required type="tel" value={form.phone} />
            </label>
            <label>
              <span>What can we help with? <b aria-hidden="true">*</b></span>
              <input name="subject" onChange={updateForm} required value={form.subject} />
            </label>
            <label className="contact-form__wide">
              <span>Project details <b aria-hidden="true">*</b></span>
              <textarea name="message" onChange={updateForm} required rows={5} value={form.message} />
            </label>
          </div>

          <button className="home-button home-button--bright" disabled={status === 'loading'} type="submit">
            {status === 'loading' ? 'Sending…' : 'Send enquiry'}
            {status !== 'loading' && <span aria-hidden="true">&rarr;</span>}
          </button>
          {feedback && (
            <p className={`contact-form__feedback contact-form__feedback--${status}`} role={status === 'error' ? 'alert' : 'status'}>
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
