import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import InquiryStatusBadge from '../../inquiries/components/InquiryStatusBadge';
import { inquiryStatusOptions } from '../../inquiries/inquiryStatuses';
import { getAdminInquiries } from '../../inquiries/services/inquiryApi';

const PAGE_SIZE = 10;

export default function InquiriesPage() {
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [reloadVersion, setReloadVersion] = useState(0);

  useEffect(() => {
    let active = true;

    getAdminInquiries({ status, page, limit: PAGE_SIZE })
      .then((data) => {
        if (active) setResult(data);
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
  }, [status, page, reloadVersion]);

  function retryInquiries() {
    setIsLoading(true);
    setError('');
    setResult(null);
    setReloadVersion((version) => version + 1);
  }

  function changeStatus(value) {
    setIsLoading(true);
    setError('');
    setResult(null);
    setPage(1);
    setStatus(value);
  }

  function changePage(nextPage) {
    setIsLoading(true);
    setError('');
    setResult(null);
    setPage(nextPage);
  }

  const totalPages = Math.max(result?.pagination.totalPages || 0, 1);

  return (
    <section className="space-y-6">
      <div>
        <p className="home-kicker">Admin · Inquiries</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Inquiry management</h1>
        <p className="mt-3 text-slate-600">Review contact requests and track their progress.</p>
      </div>

      <label className="flex max-w-xs flex-col gap-2 text-sm font-semibold text-ink">
        Filter by status
        <select
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal"
          onChange={(event) => changeStatus(event.target.value)}
          value={status}
        >
          <option value="">All statuses</option>
          {inquiryStatusOptions.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      {error && (
        <div className="workspace-notice flex flex-wrap items-center justify-between gap-3" role="alert">
          <span>{error}</span>
          <button className="font-semibold underline" onClick={retryInquiries} type="button">
            Try again
          </button>
        </div>
      )}

      {isLoading ? (
        <p className="text-sm text-slate-600">Loading inquiries…</p>
      ) : result?.inquiries?.length ? (
        <>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3 font-semibold">Subject</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Received</th>
                  <th className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {result.inquiries.map((inquiry) => (
                  <tr key={inquiry._id}>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-ink">{inquiry.name}</p>
                      <p className="text-xs text-slate-500">{inquiry.email}</p>
                    </td>
                    <td className="px-4 py-3">{inquiry.subject}</td>
                    <td className="px-4 py-3"><InquiryStatusBadge status={inquiry.status} /></td>
                    <td className="px-4 py-3 text-slate-600">{new Date(inquiry.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3">
                      <Link className="font-semibold text-teal hover:underline" to={`/admin/inquiries/${inquiry._id}`}>
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm text-slate-600">
            <span>{result.pagination.total} total inquiries</span>
            <div className="flex items-center gap-2">
              <button
                className="rounded-lg border border-slate-300 px-3 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                disabled={page <= 1}
                onClick={() => changePage(page - 1)}
                type="button"
              >
                Previous
              </button>
              <span>Page {page} of {totalPages}</span>
              <button
                className="rounded-lg border border-slate-300 px-3 py-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                disabled={page >= totalPages}
                onClick={() => changePage(page + 1)}
                type="button"
              >
                Next
              </button>
            </div>
          </div>
        </>
      ) : !error ? (
        <p className="workspace-notice" role="status">No inquiries match this filter.</p>
      ) : null}
    </section>
  );
}
