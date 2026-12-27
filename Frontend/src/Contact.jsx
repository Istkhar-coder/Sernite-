import { useState } from 'react';

const empty = { name: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle');

  async function submit(e) {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('http://localhost:5000/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setForm(empty);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="px-[5%] py-16 md:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Let’s work together</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Contact us</h1>
          <p className="max-w-md text-lg leading-relaxed text-slate-600">Tell us a little about your project and our team will be in touch.</p>
        </div>
        <form className="grid gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8" onSubmit={submit}>
        {Object.keys(empty).map(key => {
          const Field = key === 'message' ? 'textarea' : 'input';
          return (
            <label className="grid gap-2 font-medium capitalize" key={key}>{key}
              <Field
                className="w-full rounded-lg border border-slate-300 bg-surface px-3 py-2.5 font-normal outline-none transition placeholder:text-slate-400 focus:border-teal focus:bg-white focus:ring-4 focus:ring-teal/10"
                required
                type={key === 'email' ? 'email' : key === 'phone' ? 'tel' : undefined}
                rows={key === 'message' ? 5 : undefined}
                value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
            </label>
          );
        })}
        <button
          className="w-fit rounded-lg bg-teal px-5 py-3 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
          disabled={status === 'loading'}
        >
          {status === 'loading' ? 'Sending…' : 'Send message'}
        </button>
        <p className="text-sm text-slate-600" role="status">
          {status === 'success' && 'Message sent. We will get back to you.'}
          {status === 'error' && 'Message not sent. Please try again.'}
        </p>
        </form>
      </div>
    </section>
  );
}
