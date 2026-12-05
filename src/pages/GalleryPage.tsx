import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Info, X } from 'lucide-react';
import { CLINIC_ASSETS } from '../data/clinicInfo.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { usePageMeta } from '../utils/seo.ts';

type GalleryCategory = 'all' | 'interiors' | 'equipment' | 'doctors';

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  imagePath?: string;
  isClinicPhotoPlaceholder?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'reception-a1b',
    title: 'Location 1 Reception & Waiting Lounge (A1B/126A)',
    category: 'interiors',
    categoryLabel: 'Reception & Interiors',
    caption:
      'Clinic photography slot — upload verified reception photograph of the A1B Block Janakpuri clinic.',
    isClinicPhotoPlaceholder: true,
  },
  {
    id: 'operatory-c2a',
    title: 'Treatment Room & Surgical Operatory (C2A/231A)',
    category: 'interiors',
    categoryLabel: 'Treatment Rooms',
    caption:
      'Clinic photography slot — upload verified clinical operatory photograph of the C2A Block Janakpuri clinic.',
    isClinicPhotoPlaceholder: true,
  },
  {
    id: 'sterilization-zone',
    title: 'Instrument Sterilization & Hygiene Bay',
    category: 'equipment',
    categoryLabel: 'Clinical Environment',
    caption:
      'Clinic photography slot — upload verified autoclave & sterilization workflow photograph.',
    isClinicPhotoPlaceholder: true,
  },
  {
    id: 'dr-sandiip',
    title: 'Dr. Sandiip S Aroraa – Founder & Chief Surgeon',
    category: 'doctors',
    categoryLabel: 'Specialist Portrait',
    caption: 'Representative editorial portrait — replaceable with verified studio portrait.',
    imagePath: CLINIC_ASSETS.drSandiipPortrait,
  },
  {
    id: 'consultation-workflow',
    title: 'Digital 3D Scan & Patient Consultation',
    category: 'equipment',
    categoryLabel: 'Patient Education',
    caption: 'Representative editorial consultation visual showing digital diagnostic discussion.',
    imagePath: CLINIC_ASSETS.heroConsultation,
  },
  {
    id: 'cosmetic-shade',
    title: 'Ceramic Shade Guide & Smile Design Tools',
    category: 'equipment',
    categoryLabel: 'Restorative & Cosmetic',
    caption: 'Representative clinical studio study of ceramic shade selection tools.',
    imagePath: CLINIC_ASSETS.cosmeticShadeGuide,
  },
  {
    id: 'clear-aligner-tray',
    title: 'Orthodontic Clear Aligner Appliances',
    category: 'equipment',
    categoryLabel: 'Orthodontics',
    caption: 'Representative studio study of custom transparent orthodontic aligners.',
    imagePath: CLINIC_ASSETS.clearAligners,
  },
  {
    id: 'team-photo-slot',
    title: 'FLOSS Dental Janakpuri Clinical Team',
    category: 'doctors',
    categoryLabel: 'Team Photograph',
    caption:
      'Clinic photography slot — upload verified group photograph with Dr. Sandiip S Aroraa, Dr. Charu M Aroraa, and clinical staff.',
    isClinicPhotoPlaceholder: true,
  },
];

export function GalleryPage() {
  usePageMeta({
    title: 'Clinic & Clinical Visual Gallery | FLOSS Dental Janakpuri',
    description:
      'Explore the FLOSS Dental Janakpuri visual gallery covering reception, treatment rooms, dental equipment, and clinician portraits.',
    canonicalPath: '/gallery',
  });

  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleItems = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter,
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % visibleItems.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((idx) =>
          idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length,
        );
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visibleItems.length]);

  const activeLightboxItem = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-white border-b border-[#263442]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#2A9D98]">Visual Showcase</p>
            <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45]">
              Clinic Environment &amp; Dental Care Gallery
            </h1>
            <p className="text-base sm:text-lg text-[#263442]/80 leading-relaxed">
              Dedicated slots for authentic Janakpuri clinic reception, treatment rooms, and team
              photography alongside representative clinical visuals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F5F7] rounded-xl self-start">
              {[
                { id: 'all', label: 'All' },
                { id: 'interiors', label: 'Clinic Spaces' },
                { id: 'equipment', label: 'Equipment & Care' },
                { id: 'doctors', label: 'Doctors & Team' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id as GalleryCategory);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-white text-[#142B45] shadow-sm font-semibold'
                      : 'text-[#263442]/75 hover:text-[#142B45]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#263442]/70 flex items-center gap-2">
              <Info className="w-4 h-4 text-[#2A9D98] shrink-0" />
              <span>
                Actual Janakpuri clinic room photos are clearly separated from representative
                editorial visuals.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group text-left bg-white border border-[#263442]/12 rounded-2xl overflow-hidden flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1F5F7]">
                  {item.imagePath ? (
                    <ResilientImage
                      src={item.imagePath}
                      alt={item.title}
                      aspectClass="aspect-[4/3]"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={item.title}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F1F5F7] to-[#E8EFF3]">
                      <div className="w-12 h-12 rounded-full bg-white border border-[#263442]/10 flex items-center justify-center mb-3">
                        <Camera className="w-5 h-5 text-[#2A9D98]" />
                      </div>
                      <span className="text-xs font-semibold text-[#142B45]">
                        Verified Clinic Photo Slot
                      </span>
                      <span className="text-xs text-[#263442]/65 mt-1 max-w-[26ch]">
                        Awaiting authorised Janakpuri facility photograph
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-xs font-semibold text-[#2A9D98]">{item.categoryLabel}</span>
                  <h2 className="font-[Manrope] text-lg font-bold text-[#142B45] leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#263442]/75 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#142B45]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="max-w-3xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#263442]/10">
              <div>
                <p className="text-xs font-semibold text-[#2A9D98]">
                  {activeLightboxItem.categoryLabel}
                </p>
                <p className="font-[Manrope] font-bold text-[#142B45]">
                  {activeLightboxItem.title}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIdx(null)}
                className="w-9 h-9 rounded-lg hover:bg-[#F1F5F7] flex items-center justify-center text-[#142B45]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/10] bg-[#F1F5F7] relative">
              {activeLightboxItem.imagePath ? (
                <ResilientImage
                  src={activeLightboxItem.imagePath}
                  alt={activeLightboxItem.title}
                  aspectClass="aspect-[16/10]"
                  className="w-full h-full object-contain bg-[#142B45]/5"
                  fallbackTitle={activeLightboxItem.title}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Camera className="w-10 h-10 text-[#2A9D98] mb-3" />
                  <p className="font-[Manrope] font-bold text-[#142B45]">
                    {activeLightboxItem.title}
                  </p>
                  <p className="text-sm text-[#263442]/75 mt-1 max-w-md">
                    {activeLightboxItem.caption}
                  </p>
                </div>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[#FAFBFC] border-t border-[#263442]/10 flex items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-[#263442]/80">{activeLightboxItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous gallery item"
                  onClick={() =>
                    setLightboxIdx((idx) =>
                      idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length,
                    )
                  }
                  className="w-9 h-9 rounded-lg border border-[#263442]/15 bg-white hover:bg-[#F1F5F7] flex items-center justify-center text-[#142B45]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next gallery item"
                  onClick={() =>
                    setLightboxIdx((idx) =>
                      idx === null ? null : (idx + 1) % visibleItems.length,
                    )
                  }
                  className="w-9 h-9 rounded-lg border border-[#263442]/15 bg-white hover:bg-[#F1F5F7] flex items-center justify-center text-[#142B45]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
