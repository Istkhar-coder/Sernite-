import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { inquiryStatusOptions } from '../../inquiries/inquiryStatuses';
import { getAdminInquiry, updateAdminInquiryStatus } from '../../inquiries/services/inquiryApi';

export default function InquiryDetailsPage() {
  const { id } = useParams();
  const [loadState, setLoadState] = useState({ id: null, inquiry: null, error: '' });
  const [status, setStatus] = useState('');
  const [saveError, setSaveError] = useState({ id: null, message: '' });
  const [feedbackState, setFeedbackState] = useState({ id: null, message: '' });
  const [isSaving, setIsSaving] = useState(false);
  const isLoading = loadState.id !== id;
  const inquiry = loadState.id === id ? loadState.inquiry : null;
  const error = isLoading ? '' : saveError.id === id ? saveError.message : loadState.error;
  const feedback = feedbackState.id === id ? feedbackState.message : '';

  useEffect(() => {
    let active = true;

    getAdminInquiry(id)
      .then(({ inquiry: currentInquiry }) => {
        if (!active) return;
        setLoadState({ id, inquiry: currentInquiry, error: '' });
        setStatus(currentInquiry.status);
      })
      .catch((requestError) => {
        if (active) setLoadState({ id, inquiry: null, error: requestError.message });
      });

    return () => {
      active = false;
    };
  }, [id]);

  async function saveStatus(event) {
    event.preventDefault();
    setIsSaving(true);
    setSaveError({ id, message: '' });
    setFeedbackState({ id, message: '' });

    try {
      const { inquiry: updatedInquiry } = await updateAdminInquiryStatus(id, status);
      setLoadState({ id, inquiry: updatedInquiry, error: '' });
      setStatus(updatedInquiry.status);
      setFeedbackState({ id, message: 'Inquiry status updated.' });
    } catch (requestError) {
      setSaveError({ id, message: requestError.message });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="space-y-6">
      <div>
        <Link className="text-sm font-semibold text-teal hover:underline" to="/admin/inquiries">
          &larr; Back to inquiries
        </Link>
        <p className="home-kicker mt-5">Admin · Inquiry details</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Inquiry details</h1>
      </div>

      {error && <p className="workspace-notice" role="alert">{error}</p>}
      {feedback && <p className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">{feedback}</p>}

      {isLoading ? (
        <p className="text-sm text-slate-600">Loading inquiry…</p>
      ) : inquiry ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <article className="space-y-5 rounded-xl border border-slate-200 p-5">
            <div>
              <h2 className="text-lg font-bold">{inquiry.subject}</h2>
              <p className="mt-1 text-sm text-slate-500">Received {new Date(inquiry.createdAt).toLocaleString()}</p>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Name</dt>
                <dd className="mt-1 font-medium">{inquiry.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</dt>
                <dd className="mt-1"><a className="text-teal hover:underline" href={`mailto:${inquiry.email}`}>{inquiry.email}</a></dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</dt>
                <dd className="mt-1"><a className="text-teal hover:underline" href={`tel:${inquiry.phone}`}>{inquiry.phone}</a></dd>
              </div>
            </dl>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Project details</h3>
              <p className="mt-2 whitespace-pre-wrap leading-relaxed text-slate-700">{inquiry.message}</p>
            </div>
          </article>

          <form className="h-fit space-y-4 rounded-xl border border-slate-200 p-5" onSubmit={saveStatus}>
            <label className="flex flex-col gap-2 text-sm font-semibold">
              Status
              <select
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal"
                onChange={(event) => setStatus(event.target.value)}
                value={status}
              >
                {inquiryStatusOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </label>
            <button className="home-button home-button--bright w-full justify-center" disabled={isSaving || status === inquiry.status} type="submit">
              {isSaving ? 'Saving…' : 'Save status'}
            </button>
          </form>
        </div>
      ) : null}
    </section>
  );
}
