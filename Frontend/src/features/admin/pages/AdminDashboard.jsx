import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import InquiryStatusBadge from '../../inquiries/components/InquiryStatusBadge';
import { getAdminSummary } from '../../inquiries/services/inquiryApi';

export default function AdminDashboard() {
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    let active = true;

    getAdminSummary()
      .then((result) => {
        if (active) setSummary(result);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadVersion]);

  function retrySummary() {
    setIsLoading(true);
    setError('');
    setReloadVersion((version) => version + 1);
  }

  const stats = summary?.stats;
  const cards = [
    ['All inquiries', stats?.totalInquiries],
    ['New', stats?.newInquiries],
    ['In progress', stats?.inProgressInquiries],
    ['Resolved', stats?.resolvedInquiries],
    ['Active users', stats?.activeUsers],
  ];

  return (
    <section className="space-y-6">
      <div>
        <p className="home-kicker">Administration</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Admin overview</h1>
        <p className="mt-3 max-w-2xl leading-relaxed text-slate-600">A snapshot of incoming inquiries and active client accounts.</p>
      </div>

      {error && (
        <div className="workspace-notice flex flex-wrap items-center justify-between gap-3" role="alert">
          <span>{error}</span>
          <button className="font-semibold underline" onClick={retrySummary} type="button">
            Try again
          </button>
        </div>
      )}

      <div aria-busy={isLoading} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map(([label, value]) => (
          <article className="workspace-module min-h-0" key={label}>
            <p className="!m-0 text-sm font-medium">{label}</p>
            <p className="!mb-0 !mt-3 text-3xl font-bold text-ink">{isLoading ? '…' : value ?? '—'}</p>
          </article>
        ))}
      </div>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Recent inquiries</h2>
            <p className="mt-1 text-sm text-slate-600">The latest messages submitted through the contact form.</p>
          </div>
          <Link className="font-semibold text-teal hover:underline" to="/admin/inquiries">
            View all inquiries <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {isLoading ? (
          <p className="text-sm text-slate-600">Loading recent inquiries…</p>
        ) : summary?.recentInquiries?.length ? (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[38rem] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3 font-semibold">Subject</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {summary.recentInquiries.map((inquiry) => (
                  <tr key={inquiry._id}>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">{inquiry.name}</p>
                      <p className="text-xs text-slate-500">{inquiry.email}</p>
                    </td>
                    <td className="px-4 py-3">{inquiry.subject}</td>
                    <td className="px-4 py-3"><InquiryStatusBadge status={inquiry.status} /></td>
                    <td className="px-4 py-3 text-slate-600">{new Date(inquiry.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : summary ? (
          <p className="workspace-notice" role="status">No inquiries have been submitted yet.</p>
        ) : null}
      </section>
    </section>
  );
}
