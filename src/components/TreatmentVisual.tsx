import type { TreatmentItem } from '../data/treatments.ts';
import { ResilientImage } from './ResilientImage.tsx';

interface TreatmentVisualProps {
  treatment: Pick<TreatmentItem, 'title' | 'imagePath' | 'visualType'>;
  aspectClass?: string;
}

export function TreatmentVisual({
  treatment,
  aspectClass = 'aspect-[4/3]',
}: TreatmentVisualProps) {
  if (treatment.imagePath) {
    return (
      <div className={`${aspectClass} w-full overflow-hidden bg-[#F1F5F7]`}>
        <ResilientImage
          src={treatment.imagePath}
          alt={`${treatment.title} at FLOSS Dental Janakpuri`}
          aspectClass={aspectClass}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          fallbackTitle={treatment.title}
        />
      </div>
    );
  }

  return (
    <div
      className={`${aspectClass} w-full bg-[#F1F5F7] flex items-center justify-center p-8 relative overflow-hidden`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 24px 24px, rgba(20,43,69,0.08) 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />
      <ClinicalVector type={treatment.visualType} />
    </div>
  );
}

function ClinicalVector({ type }: { type: TreatmentItem['visualType'] }) {
  switch (type) {
    case 'endodontic':
      return (
        <svg viewBox="0 0 120 96" className="w-28 h-24 relative z-10" fill="none" aria-hidden="true">
          <path
            d="M39 18c-9 0-15 7-15 17 0 13 6 24 10 39 2 6 6 9 10 9s6-4 8-10l4-14c1-3 3-4 4-4s3 1 4 4l4 14c2 6 4 10 8 10s8-3 10-9c4-15 10-26 10-39 0-10-6-17-15-17-6 0-11 3-15 5-4 2-8 2-12 0-4-2-9-5-15-5Z"
            fill="#FAFBFC"
            stroke="#142B45"
            strokeWidth="2.2"
          />
          <path
            d="M52 34c-2 10-4 23-7 38M68 34c2 10 4 23 7 38"
            stroke="#2A9D98"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="31" r="6" fill="#C8AE83" fillOpacity="0.35" stroke="#C8AE83" strokeWidth="1.5" />
        </svg>
      );
    case 'surgery':
      return (
        <svg viewBox="0 0 120 96" className="w-28 h-24 relative z-10" fill="none" aria-hidden="true">
          <rect x="20" y="18" width="80" height="60" rx="12" fill="#FAFBFC" stroke="#142B45" strokeOpacity="0.16" />
          <path
            d="M44 30c-5 0-9 5-9 11 0 9 5 17 8 27 1 3 4 5 6 5s4-3 5-7l2-8c1-2 2-3 4-3s3 1 4 3l2 8c1 4 3 7 5 7s5-2 6-5c3-10 8-18 8-27 0-6-4-11-9-11-4 0-7 2-10 3-4 2-8 2-12 0-3-1-6-3-10-3Z"
            stroke="#142B45"
            strokeWidth="2"
          />
          <path d="M30 48h60" stroke="#2A9D98" strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="84" cy="30" r="4" fill="#C8AE83" />
        </svg>
      );
    case 'pathology':
      return (
        <svg viewBox="0 0 120 96" className="w-28 h-24 relative z-10" fill="none" aria-hidden="true">
          <circle cx="54" cy="44" r="22" fill="#FAFBFC" stroke="#142B45" strokeWidth="2.2" />
          <circle cx="54" cy="44" r="13" stroke="#2A9D98" strokeWidth="1.8" />
          <path d="M70 60l19 19" stroke="#142B45" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 44h12M54 38v12" stroke="#C8AE83" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'aesthetics':
      return (
        <svg viewBox="0 0 120 96" className="w-28 h-24 relative z-10" fill="none" aria-hidden="true">
          <path
            d="M28 54c12-16 52-16 64 0"
            stroke="#142B45"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M36 46c10 14 38 14 48 0"
            stroke="#2A9D98"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="60" cy="28" r="5" stroke="#C8AE83" strokeWidth="1.8" />
          <path d="M24 30h16M80 30h16" stroke="#142B45" strokeOpacity="0.25" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'pediatric':
      return (
        <svg viewBox="0 0 120 96" className="w-28 h-24 relative z-10" fill="none" aria-hidden="true">
          <path
            d="M44 26c-8 0-14 6-14 14 0 10 5 19 8 28 1 4 4 6 7 6s5-3 6-7l2-8c1-2 3-3 7-3s6 1 7 3l2 8c1 4 3 7 6 7s6-2 7-6c3-9 8-18 8-28 0-8-6-14-14-14-5 0-9 2-12 4-3 1-5 1-8 0-3-2-7-4-12-4Z"
            fill="#FAFBFC"
            stroke="#142B45"
            strokeWidth="2"
          />
          <path d="M51 44c3 3 15 3 18 0" stroke="#2A9D98" strokeWidth="2" strokeLinecap="round" />
          <circle cx="49" cy="37" r="2" fill="#142B45" />
          <circle cx="71" cy="37" r="2" fill="#142B45" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 96" className="w-28 h-24 relative z-10" fill="none" aria-hidden="true">
          <rect x="24" y="20" width="72" height="56" rx="10" fill="#FAFBFC" stroke="#142B45" strokeWidth="2" />
          <path d="M40 48h40M60 32v32" stroke="#2A9D98" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
