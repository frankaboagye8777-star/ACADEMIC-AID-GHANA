import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS, WHATSAPP_MESSAGES } from '../lib/constants';

const QUICK_TOPICS = [
  { label: 'WASSCE Registration', message: WHATSAPP_MESSAGES.wassce },
  { label: 'BECE Registration', message: WHATSAPP_MESSAGES.bece },
  { label: 'Biometric Assistance', message: WHATSAPP_MESSAGES.biometric },
  { label: 'Tuition Services', message: WHATSAPP_MESSAGES.tuition },
  { label: 'Educational Guidance', message: WHATSAPP_MESSAGES.guidance },
];

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {open && (
        <div
          className="mb-3 w-72 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden"
          role="dialog"
          aria-label="WhatsApp enquiry options"
        >
          <div className="bg-[#102B50] px-4 py-3 flex items-center justify-between text-white">
            <div>
              <p className="text-sm font-semibold">Chat on WhatsApp</p>
              <p className="text-xs text-slate-300 tabular-nums">{BUSINESS.whatsappNumber}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-md hover:bg-white/10 transition-smooth cursor-pointer"
              aria-label="Close WhatsApp menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-2 divide-y divide-slate-100">
            {QUICK_TOPICS.map((topic) => (
              <a
                key={topic.label}
                href={buildWhatsAppUrl(topic.message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 text-sm font-medium text-[#102B50] hover:bg-[#F4F6F9] rounded-lg transition-smooth"
              >
                <span>{topic.label}</span>
                <MessageCircle className="w-4 h-4 text-[#16A34A] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-13 h-13 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg flex items-center justify-center transition-smooth hover:scale-105 cursor-pointer"
        aria-label="Open WhatsApp enquiry menu"
        aria-expanded={open}
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>
    </div>
  );
}
