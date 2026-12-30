import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { createInquiry } from './features/inquiries/services/inquiryApi';
import { services } from './data';

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  serviceSlug: '',
  details: '',
};

const quoteSteps = [
  ['01', 'Choose a service', 'Pick the area that best fits your project.'],
  ['02', 'Share the details', 'Tell us about your goals, users, and constraints.'],
  ['03', 'Plan a conversation', 'We will review your request and discuss the next step.'],
];

export default function Quote() {
  const [searchParams] = useSearchParams();
  const requestedService = services.find(service => service.slug === searchParams.get('service'));
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    serviceSlug: requestedService?.slug || '',
  }));
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');
  const selectedService = services.find(service => service.slug === form.serviceSlug);

  function updateForm(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('');
    }
  }

  async function submit(event) {
    event.preventDefault();
    setStatus('loading');
    setFeedback('');

    const serviceName = selectedService?.name || 'General project';
    const details = form.details.trim();

    try {
      await createInquiry({
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: `Quote request: ${serviceName}`,
        message: `Requested service: ${serviceName}\n\nProject details:\n${details}`,
      });
      setForm(emptyForm);
      setStatus('success');
      setFeedback('Your quote request has been submitted. Thank you for sharing your project details.');
    } catch (error) {
      setStatus('error');
      setFeedback(error.message);
    }
  }

  return (
    <section className="contact-page quote-page px-[5%] py-14 md:py-20">
      <div className="contact-page__layout mx-auto max-w-7xl">
        <div className="contact-page__intro">
          <p className="home-kicker">Request a quote</p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">Let&apos;s shape the right solution for you.</h1>
          <p className="contact-page__lead">
            Share a few details about your project. We&apos;ll use them to understand what you need and prepare a useful next conversation.
          </p>

          <div className="contact-next-steps">
            <p className="contact-next-steps__label">A clear next step</p>
            <ol>
              {quoteSteps.map(([number, title, description]) => (
                <li key={number}>
                  <span>{number}</span>
                  <div><strong>{title}</strong><p>{description}</p></div>
                </li>
              ))}
            </ol>
          </div>

          <nav className="contact-page__links" aria-label="Explore Sernite">
            <Link to="/services">Explore services <span aria-hidden="true">&rarr;</span></Link>
            <Link to="/contact">Ask a question <span aria-hidden="true">&rarr;</span></Link>
          </nav>
        </div>

        <form className="contact-form contact-page__form" onSubmit={submit}>
          <div className="contact-form__heading">
            <p className="home-kicker">Project details</p>
            <h2>Tell us what you have in mind</h2>
            <p>Fields marked <span aria-hidden="true">*</span> are required.</p>
          </div>

          <div className="contact-form__grid">
            <label>
              <span>Name <b aria-hidden="true">*</b></span>
              <input autoComplete="name" maxLength={100} name="name" onChange={updateForm} required value={form.name} />
            </label>
            <label>
              <span>Email <b aria-hidden="true">*</b></span>
              <input autoComplete="email" maxLength={254} name="email" onChange={updateForm} required type="email" value={form.email} />
            </label>
            <label>
              <span>Phone <b aria-hidden="true">*</b></span>
              <input autoComplete="tel" maxLength={40} name="phone" onChange={updateForm} required type="tel" value={form.phone} />
            </label>
            <label>
              <span>Service <b aria-hidden="true">*</b></span>
              <select name="serviceSlug" onChange={updateForm} required value={form.serviceSlug}>
                <option disabled value="">Choose a service</option>
                <option value="general">I&apos;m not sure yet</option>
                {services.map(service => (
                  <option key={service.slug} value={service.slug}>{service.name}</option>
                ))}
              </select>
            </label>
            {selectedService && (
              <p className="quote-service-summary" id="quote-service-summary" aria-live="polite">
                {selectedService.summary}
              </p>
            )}
            <label className="contact-form__wide">
              <span>Project details <b aria-hidden="true">*</b></span>
              <textarea maxLength={5000} name="details" onChange={updateForm} required rows={5} value={form.details} />
            </label>
          </div>

          <button className="home-button home-button--bright" disabled={status === 'loading'} type="submit">
            {status === 'loading' ? 'Submitting…' : 'Request a quote'}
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
