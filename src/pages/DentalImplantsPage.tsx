import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, Phone } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_BRANCHES } from '../data/clinicInfo.ts';
import { FaqAccordion } from '../components/FaqAccordion.tsx';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { buildFaqJsonLd, usePageMeta } from '../utils/seo.ts';

const IMPLANT_MODALITIES = [
  {
    title: 'Single-Tooth Implants',
    slug: 'single-tooth-dental-implants',
    summary:
      'Replaces one missing root and crown without reshaping adjacent intact natural teeth.',
  },
  {
    title: 'Multiple-Tooth Implants',
    slug: 'multiple-dental-implants',
    summary:
      'Strategically placed implants supporting a fixed ceramic bridge across consecutive tooth gaps.',
  },
  {
    title: 'Full-Mouth Rehabilitation',
    slug: 'full-mouth-dental-implants',
    summary:
      'Coordinated surgical and prosthetic restoration of an entire upper or lower arch for stable chewing.',
  },
  {
    title: 'All-on-4 Concept',
    slug: 'all-on-4-dental-implants',
    summary:
      'Four implants—two vertical anteriorly and two angled posteriorly—planned to maximise native bone support where suitable.',
  },
];

const IMPLANT_JOURNEY = [
  {
    step: '01',
    title: 'Consultation & 3D Assessment',
    detail:
      'Medical history evaluation, gum check, and digital X-ray or CBCT imaging to evaluate jawbone volume, density, and nerve/sinus landmarks.',
  },
  {
    step: '02',
    title: 'Personalised Surgical & Prosthetic Plan',
    detail:
      'Discussion of implant count, whether socket preservation or grafting is advised, provisional options, and transparent cost and schedule estimates.',
  },
  {
    step: '03',
    title: 'Precision Implant Placement & Healing',
    detail:
      'Aseptic surgical placement under local anaesthesia led by Dr. Sandiip S Aroraa, followed by a tailored bone integration (osseointegration) period.',
  },
  {
    step: '04',
    title: 'Custom Crown or Full-Arch Restoration',
    detail:
      'Impressions and custom abutment/prosthesis fabrication matched to your natural bite and tooth shade, plus ongoing hygiene maintenance.',
  },
];

const IMPLANT_FAQS = [
  {
    question: 'Who may be suitable for dental implants?',
    answer:
      'Adults with one or more missing teeth, healthy or treated gums, and sufficient jawbone support—or willingness to undergo bone augmentation if advised—are generally evaluated as candidates. Conditions such as uncontrolled diabetes or heavy smoking affect healing and are reviewed honestly during consultation.',
  },
  {
    question: 'Are dental implant outcomes or fixed healing timelines guaranteed?',
    answer:
      'No ethical surgical clinic can promise identical timelines or guaranteed outcomes. Osseointegration depends on individual biology, bone quality, systemic health, and oral hygiene.',
  },
  {
    question: 'What is recovery like after implant placement?',
    answer:
      'Most patients manage mild post-operative swelling or tenderness with prescribed medications, cold packs on Day 1, and a soft diet for several days. Detailed written instructions are given before you leave.',
  },
  {
    question: 'How long do dental implants require maintenance?',
    answer:
      'Like natural teeth, implants require twice-daily brushing, interdental cleaning, and periodic clinic reviews so surrounding gum tissues stay free of inflammation.',
  },
];

export function DentalImplantsPage() {
  usePageMeta({
    title: 'Dental Implants in Janakpuri | FLOSS Dental – Dr. Sandiip S Aroraa',
    description:
      'Specialist-led single, multiple, All-on-4, and full-mouth dental implants in Janakpuri, New Delhi by Oral & Maxillofacial Surgeon Dr. Sandiip S Aroraa.',
    canonicalPath: '/dental-implants',
    jsonLd: buildFaqJsonLd(IMPLANT_FAQS),
  });

  return (
    <div className="bg-[#FAFBFC]">
      {/* Hero */}
      <section className="bg-white border-b border-[#263442]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#2A9D98]">
              Specialist Oral Surgery &amp; Implantology
            </p>
            <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45] leading-tight">
              Dental Implants Planned with Surgical Precision
            </h1>
            <p className="text-base sm:text-lg text-[#263442]/85 leading-relaxed">
              Evaluated and placed by Dr. Sandiip S Aroraa (BDS, MDS – Oral &amp; Maxillofacial
              Surgery) across our Janakpuri clinics, helping restore stable biting function and
              natural aesthetics.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/contact?treatment=Dental%20Implants%20Consultation#appointment-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
              >
                <span>Book Implant Assessment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={CLINIC_BRANCHES[0].phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold font-mono tabular-nums text-[#142B45] bg-[#F1F5F7] hover:bg-[#e4ecf0] rounded-lg transition-colors"
              >
                <Phone className="w-4 h-4 text-[#2A9D98]" />
                <span>+91 88834 39111</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#263442]/12 bg-[#FAFBFC] flex items-center justify-center">
            <ResilientImage
              src={CLINIC_ASSETS.implantDiagram}
              alt="Architectural diagram illustrating titanium dental implant fixture, abutment, and ceramic crown"
              aspectClass="aspect-[16/9]"
              className="w-full h-full object-contain bg-[#FAFBFC]"
              fallbackTitle="Dental Implant Structure Overview"
            />
          </div>
        </div>
      </section>

      {/* What Are Implants & Suitability */}
      <section className="py-16 lg:py-20 border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45]">
              What Are Dental Implants?
            </h2>
            <p className="text-base text-[#263442]/85 leading-relaxed">
              A dental implant is a biocompatible titanium fixture positioned within the jawbone to
              serve as an artificial tooth root. As surrounding bone heals closely around the
              fixture, it creates a stable foundation for a single ceramic crown, a fixed bridge, or
              a full-arch prosthesis.
            </p>
            <p className="text-base text-[#263442]/85 leading-relaxed">
              Because implants anchor directly in the jawbone rather than resting on neighbouring
              teeth or loose gums, they preserve adjacent enamel structure and help maintain local
              bone stimulation.
            </p>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#263442]/12 rounded-2xl p-7 space-y-4">
            <h2 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
              Who May Be Suitable for Implants?
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#263442]/85">
              {[
                'Adults missing one, several, or all teeth due to decay, fracture, or gum disease',
                'Patients frustrated by loose or uncomfortable removable dentures',
                'Individuals with healthy gums or treated periodontal status and adequate jawbone volume',
                'Patients with well-managed systemic health (medical history and habits are reviewed thoroughly)',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2A9D98] shrink-0 mt-1" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Implant Options Grid */}
      <section className="py-16 lg:py-20 bg-[#F1F5F7] border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-[#2A9D98]">Implant Solutions</p>
            <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45]">
              Tailored Pathways from Single Teeth to Full-Arch Care
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPLANT_MODALITIES.map((mod) => (
              <div
                key={mod.slug}
                className="bg-white border border-[#263442]/10 rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2.5">
                  <h3 className="font-[Manrope] text-xl font-bold text-[#142B45]">{mod.title}</h3>
                  <p className="text-sm text-[#263442]/80 leading-relaxed">{mod.summary}</p>
                </div>
                <Link
                  to={`/treatments/${mod.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A9D98] hover:text-[#142B45] transition-colors"
                >
                  <span>Detailed Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Implant Journey */}
      <section className="py-16 lg:py-20 border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-semibold text-[#2A9D98]">Step-by-Step Care</p>
            <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45]">
              The Implant Treatment Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPLANT_JOURNEY.map((stage) => (
              <div
                key={stage.step}
                className="bg-white border border-[#263442]/10 rounded-2xl p-6 space-y-3"
              >
                <span className="font-mono text-sm font-semibold text-[#2A9D98] tabular-nums">
                  {stage.step}
                </span>
                <h3 className="font-[Manrope] text-lg font-bold text-[#142B45]">{stage.title}</h3>
                <p className="text-sm text-[#263442]/80 leading-relaxed">{stage.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recovery & FAQs */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-4">
            <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45]">
              Frequently Asked Questions About Dental Implants
            </h2>
            <FaqAccordion items={IMPLANT_FAQS} />
          </div>

          <div className="p-5 rounded-xl bg-[#F1F5F7] text-xs sm:text-sm text-[#263442]/80 flex items-start gap-3">
            <Info className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
            <span>
              Individual implant suitability, grafting requirements, and healing durations are
              confirmed only after CBCT/radiographic and clinical evaluation. We never promise
              fixed healing timelines or guaranteed outcomes.
            </span>
          </div>

          <div className="bg-[#142B45] text-white rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="font-[Manrope] text-2xl font-bold text-white">
                Ready for an Honest Implant Evaluation?
              </h3>
              <p className="text-sm text-white/80">
                Meet Dr. Sandiip S Aroraa at our A1B Block or C2A Block Janakpuri clinics.
              </p>
            </div>
            <Link
              to="/contact?treatment=Dental%20Implants%20Consultation#appointment-form"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#142B45] bg-[#C8AE83] hover:bg-[#d7c099] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
