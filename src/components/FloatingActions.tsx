import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { CLINIC_BRANCHES } from '../data/clinicInfo.ts';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {waOpen && (
        <div className="w-64 bg-white border border-[#263442]/15 rounded-xl shadow-xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#142B45]">WhatsApp Clinic Desk</span>
            <button
              type="button"
              aria-label="Close WhatsApp options"
              onClick={() => setWaOpen(false)}
              className="p-1 text-[#263442]/60 hover:text-[#142B45] rounded"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-1.5">
            {CLINIC_BRANCHES.map((branch) => (
              <a
                key={branch.id}
                href={branch.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-2.5 rounded-lg bg-[#F1F5F7] hover:bg-[#2A9D98]/15 transition-colors"
              >
                <span className="block text-xs font-semibold text-[#142B45]">
                  {branch.shortName}
                </span>
                <span className="block text-xs font-mono tabular-nums text-[#263442]/80 mt-0.5">
                  {branch.phoneDisplay}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-white text-[#142B45] border border-[#263442]/15 shadow-md hover:bg-[#F1F5F7] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98]"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setWaOpen((v) => !v)}
          aria-label="Contact FLOSS Dental on WhatsApp"
          aria-expanded={waOpen}
          className="w-11 h-11 rounded-full bg-[#2A9D98] text-white shadow-md hover:bg-[#228580] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#142B45]"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
