import { inquiryStatusOptions } from '../inquiryStatuses';

const statusLabels = Object.fromEntries(inquiryStatusOptions.map(({ value, label }) => [value, label]));

const statusClasses = {
  new: 'bg-teal-50 text-teal-800',
  in_progress: 'bg-amber-50 text-amber-800',
  resolved: 'bg-emerald-50 text-emerald-800',
};

export default function InquiryStatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusClasses[status] || 'bg-slate-100 text-slate-700'}`}>
      {statusLabels[status] || status}
    </span>
  );
}
