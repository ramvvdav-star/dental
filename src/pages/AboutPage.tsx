import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { CLINIC_ASSETS, CLINIC_BRANCHES } from '../data/clinicInfo.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { buildClinicJsonLd, usePageMeta } from '../utils/seo.ts';

const HYGIENE_STANDARDS = [
  'Multi-stage ultrasonic cleaning and autoclaved surgical instrumentation',
  'Single-use disposable needles, gloves, suction tips, and sterile drapes where indicated',
  'Structured surface disinfection between every patient consultation',
  'Dedicated sterile surgical setup for dental implants and wisdom tooth extractions',
];

export function AboutPage() {
  usePageMeta({
    title: 'About FLOSS Dental Janakpuri | Established 2020',
    description:
      'Learn about FLOSS Dental Janakpuri, founded in 2020 by Dr. Sandiip S Aroraa—our patient-first approach, clinical hygiene standards, and maxillofacial expertise.',
    canonicalPath: '/about',
    jsonLd: buildClinicJsonLd(window.location.origin),
  });

  return (
    <div className="bg-[#FAFBFC]">
      <section className="border-b border-[#263442]/10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-sm font-semibold text-[#2A9D98]">
              About Us <span aria-hidden="true">·</span> Established 2020
            </p>
            <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45] leading-tight">
              Specialist-Led Dental Care Built on Trust &amp; Transparency
            </h1>
            <p className="text-base sm:text-lg text-[#263442]/85 leading-relaxed">
              FLOSS Dental Janakpuri was founded in 2020 under the clinical leadership of Dr. Sandiip
              S Aroraa (MDS – Oral &amp; Maxillofacial Surgery) to provide neighbourhood access to
              specialist implantology, oral surgery, and comprehensive family dentistry across
              Janakpuri, New Delhi.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#263442]/12 bg-[#F1F5F7]">
            <ResilientImage
              src={CLINIC_ASSETS.heroConsultation}
              alt="Patient consultation and treatment explanation at FLOSS Dental Janakpuri"
              aspectClass="aspect-[4/3]"
              className="w-full h-full object-cover"
              fallbackTitle="FLOSS Dental Janakpuri Consultation Suite"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-sm font-semibold text-[#2A9D98]">Journey &amp; Vision</p>
            <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45]">
              From a Focused Neighbourhood Practice to Two Janakpuri Centres
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base text-[#263442]/85 leading-relaxed">
            <p>
              Patients frequently delay dental care out of fear of hurried consultations, unclear
              diagnoses, or discomfort. From day one in 2020, FLOSS Dental set out to replace that
              uncertainty with unhurried explanation, honest clinical recommendations, and calm,
              hygiene-conscious rooms.
            </p>
            <p>
              Today, we serve families, working professionals, and senior patients across two
              ground-floor locations in Janakpuri—at A1B/126A (Opposite A1B DDA Market) and
              C2A/231A (Opposite Delhi Jal Board, Lal Sain Mandir Marg)—offering continuity from
              preventive pediatric visits to advanced maxillofacial surgery.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F1F5F7] border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#263442]/10 rounded-2xl p-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2A9D98]">
              <ShieldCheck className="w-5 h-5" />
              <span>Clinical Hygiene Standards</span>
            </div>
            <h3 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
              Strict Sterilization &amp; Infection Control
            </h3>
            <ul className="space-y-3 text-sm text-[#263442]/85">
              {HYGIENE_STANDARDS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#263442]/10 rounded-2xl p-8 space-y-5">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#2A9D98]">
              <MapPin className="w-5 h-5" />
              <span>Comprehensive Care &amp; Education</span>
            </div>
            <h3 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
              Patient Education &amp; Multidisciplinary Scope
            </h3>
            <p className="text-sm text-[#263442]/85 leading-relaxed">
              We believe an informed patient makes confident healthcare choices. Before beginning
              any procedure, we explain diagnostic radiographs, alternatives, expected recovery, and
              preventive maintenance clearly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {CLINIC_BRANCHES.map((b) => (
                <div key={b.id} className="p-3.5 rounded-xl bg-[#FAFBFC] border border-[#263442]/10">
                  <p className="text-xs font-semibold text-[#142B45]">{b.shortName}</p>
                  <p className="text-xs text-[#263442]/75 mt-1">{b.fullAddress}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45]">
            Meet the Clinicians Behind FLOSS Dental
          </h2>
          <p className="text-base text-[#263442]/80">
            Explore qualifications, surgical specialisations, and book a consultation at either
            Janakpuri clinic.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
            >
              <span>Meet Our Doctors</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact#appointment-form"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#142B45] bg-[#F1F5F7] hover:bg-[#e5edf1] rounded-lg transition-colors"
            >
              <span>Schedule a Visit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
