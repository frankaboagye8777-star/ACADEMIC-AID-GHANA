import type { ApplicationStatus } from '../../types';

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  New: 'text-[#174A7E] bg-[#174A7E]/10',
  Contacted: 'text-indigo-800 bg-indigo-50',
  Pending: 'text-amber-800 bg-amber-50',
  'In Progress': 'text-[#102B50] bg-[#F8F0DB]',
  Completed: 'text-emerald-800 bg-emerald-50',
  Cancelled: 'text-red-800 bg-red-50',
};

export function RecordStatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-semibold rounded whitespace-nowrap ${
        STATUS_STYLES[status] || 'text-slate-700 bg-slate-100'
      }`}
    >
      {status}
    </span>
  );
}
