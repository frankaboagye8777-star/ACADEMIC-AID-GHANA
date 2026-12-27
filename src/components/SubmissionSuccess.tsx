import { useEffect, useRef } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS } from '../lib/constants';

interface SubmissionSuccessProps {
  title: string;
  referenceNumber: string;
  summary: string;
  whatsappContext: string;
  onReset: () => void;
  resetLabel?: string;
}

export function SubmissionSuccess({
  title,
  referenceNumber,
  summary,
  whatsappContext,
  onReset,
  resetLabel = 'Submit Another Request',
}: SubmissionSuccessProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  const waMessage = `Hello Academic Aid Ghana, I just submitted ${whatsappContext}. My reference number is ${referenceNumber}. Please let me know the next steps.`;

  return (
    <div ref={cardRef} className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-2 flex-1">
          <h3 className="font-display text-2xl font-bold text-[#0B3B2E]">
            {title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">{summary}</p>
        </div>
      </div>

      <div className="mt-6 bg-[#F4F7F6] border border-slate-200 rounded-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <span className="text-xs font-medium text-slate-600">
          Your Application Reference Number
        </span>
        <span className="font-mono-tabular text-lg font-medium text-[#0B3B2E] tracking-wider">
          {referenceNumber}
        </span>
      </div>

      <p className="mt-4 text-xs text-slate-500 leading-relaxed">
        Please save this reference number. Our team will contact you via telephone ({BUSINESS.phoneDisplay}) or WhatsApp ({BUSINESS.whatsappNumber}) to confirm your details and guide you through the next step.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href={buildWhatsAppUrl(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#16A34A] rounded-lg hover:bg-[#15803D] transition-smooth"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          Follow Up on WhatsApp
        </a>
        <button
          type="button"
          onClick={onReset}
          className="px-5 py-2.5 text-sm font-medium text-[#0B3B2E] border border-slate-300 rounded-lg hover:bg-[#F4F7F6] transition-smooth cursor-pointer"
        >
          {resetLabel}
        </button>
      </div>
    </div>
  );
}
