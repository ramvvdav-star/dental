import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import {
  CLINIC_ASSETS,
  CLINIC_BRANCHES,
  DOCTORS,
  TRUST_INDICATORS,
  WHY_CHOOSE_PILLARS,
} from '../data/clinicInfo.ts';
import { getFeaturedTreatments } from '../data/treatments.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { TreatmentVisual } from '../components/TreatmentVisual.tsx';
import { buildClinicJsonLd, usePageMeta } from '../utils/seo.ts';

const VERIFIED_REVIEW_SLOTS = [
  {
    slotLabel: 'Verified Patient Review Slot 01 · Dental Implants (A1B Janakpuri)',
    quote:
      'Replace with an authorised, verified patient review detailing their implant consultation, surgical comfort, and follow-up experience with Dr. Sandiip S Aroraa.',
    attribution: 'Verified Patient Name & Consent Record Pending Clinic Publication',
  },
  {
    slotLabel: 'Verified Patient Review Slot 02 · Wisdom Tooth Surgery (C2A Janakpuri)',
    quote:
      'Replace with an authorised, verified patient review describing clear pre-operative guidance, hygiene standards, and recovery follow-up.',
    attribution: 'Verified Patient Name & Consent Record Pending Clinic Publication',
  },
  {
    slotLabel: 'Verified Patient Review Slot 03 · Family & Restorative Care',
    quote:
      'Replace with an authorised, verified patient review reflecting routine checkups, root canal care, or cosmetic smile planning at FLOSS Dental Janakpuri.',
    attribution: 'Verified Patient Name & Consent Record Pending Clinic Publication',
  },
];

export function HomePage() {
  usePageMeta({
    title: 'FLOSS Dental Janakpuri | Dental Implants & Oral Surgery',
    description:
      'Established in 2020 and led by Dr. Sandiip S Aroraa, FLOSS Dental Janakpuri provides dental implants, oral surgery, smile makeovers, and family dental care.',
    canonicalPath: '/',
    jsonLd: buildClinicJsonLd(window.location.origin),
  });

  const featuredTreatments = getFeaturedTreatments();
  const [reviewIdx, setReviewIdx] = useState(0);

  return (
    <div>
      {/* 1. Split Hero Section */}
      <section className="relative bg-[#FAFBFC] border-b border-[#263442]/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#2A9D98]/6 blur-3xl"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <div className="text-xs sm:text-sm font-medium text-[#2A9D98] tracking-wide">
                Janakpuri, New Delhi <span aria-hidden="true">·</span> Established 2020
              </div>

              <h1 className="font-[Manrope] text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.1] tracking-tight text-[#142B45]">
                Your Smile Deserves Expert Care.
              </h1>

              <p className="text-base sm:text-lg text-[#263442]/85 leading-relaxed max-w-xl">
                Experience advanced dentistry, precision oral surgery, and personalised smile
                transformations with the expertise of Dr. Sandiip S Aroraa and the FLOSS Dental
                team.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact#appointment-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98] focus-visible:ring-offset-2"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/treatments"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#142B45] bg-white border border-[#263442]/18 hover:bg-[#F1F5F7] rounded-lg transition-colors duration-200 whitespace-nowrap"
                >
                  Explore Our Treatments
                </Link>
              </div>

              <div className="pt-4 border-t border-[#263442]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#263442]/75">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2A9D98]" />
                  <span>Two Ground-Floor Clinics in Janakpuri</span>
                </span>
                <span>A1B/126A &amp; C2A/231A</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full rounded-2xl overflow-hidden border border-[#263442]/12 bg-[#F1F5F7] min-h-[320px] lg:min-h-[460px]">
                <ResilientImage
                  src={CLINIC_ASSETS.heroConsultation}
                  alt="Dental specialist reviewing digital 3D imaging with a patient at FLOSS Dental Janakpuri"
                  eager
                  aspectClass="aspect-[4/3]"
                  className="w-full h-full lg:h-full object-cover"
                  fallbackTitle="Specialist Consultation at FLOSS Dental Janakpuri"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#142B45]/85 via-[#142B45]/45 to-transparent p-6 text-white">
                  <p className="text-xs font-medium text-[#C8AE83]">
                    Led by Dr. Sandiip S Aroraa · MDS, Oral &amp; Maxillofacial Surgery
                  </p>
                  <p className="text-sm font-medium text-white/95 mt-1">
                    Diagnostic clarity, unhurried consultations, and hygiene-first clinical rooms.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width Trust Indicators Strip */}
      <section className="bg-[#F1F5F7] border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {TRUST_INDICATORS.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="text-xs font-semibold text-[#2A9D98] tracking-wide">
                  {item.label}
                </div>
                <div className="font-[Manrope] text-xl sm:text-2xl font-bold text-[#142B45] tabular-nums">
                  {item.value}
                </div>
                <p className="text-xs sm:text-sm text-[#263442]/75 leading-snug">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Introduction Philosophy Section */}
      <section className="py-16 lg:py-24 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm font-semibold text-[#2A9D98]">Our Clinical Philosophy</p>
              <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold leading-tight text-[#142B45]">
                Where Advanced Dentistry Meets Personalised Care.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#263442]/85 leading-relaxed">
              <p>
                Since opening in Janakpuri in 2020, FLOSS Dental has been built around a straightforward
                conviction: clinical precision belongs together with genuine human warmth. Every
                appointment begins by listening carefully to your concerns, reviewing imaging openly,
                and outlining conservative options without pressure.
              </p>
              <p>
                Whether you visit us for a routine preventive checkup, gentle pediatric care,
                impacted wisdom tooth surgery, or full-mouth dental implant rehabilitation, our team
                maintains structured sterilization standards and clear post-treatment guidance so you
                feel informed at every stage.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B45] hover:text-[#2A9D98] transition-colors"
                >
                  <span>Read more about FLOSS Dental Janakpuri</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Treatments (All 8 Required Cards) */}
      <section className="py-16 lg:py-24 bg-[#F1F5F7] border-y border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-semibold text-[#2A9D98]">Clinical Capabilities</p>
              <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold text-[#142B45]">
                Featured Dental &amp; Surgical Treatments
              </h2>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B45] hover:text-[#2A9D98] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All 31 Treatments</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredTreatments.map((item) => {
              const targetPath = item.homeLinkOverride || `/treatments/${item.slug}`;
              return (
                <article
                  key={item.slug}
                  className="group bg-white border border-[#263442]/10 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <TreatmentVisual treatment={item} aspectClass="aspect-[4/3]" />
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-[Manrope] text-lg font-bold text-[#142B45] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#263442]/80 leading-relaxed">
                        {item.shortDescription}
                      </p>
                    </div>
                    <Link
                      to={targetPath}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A9D98] group-hover:text-[#142B45] transition-colors pt-2"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Meet the Specialists */}
      <section className="py-16 lg:py-24 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-semibold text-[#2A9D98]">Our Clinicians</p>
              <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold text-[#142B45]">
                Meet the Specialists
              </h2>
            </div>
            <Link
              to="/doctors"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B45] hover:text-[#2A9D98] transition-colors whitespace-nowrap"
            >
              <span>Full Doctor Profiles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {DOCTORS.map((doc) => (
              <article
                key={doc.slug}
                className="bg-white border border-[#263442]/12 rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
              >
                <div className="sm:col-span-5 bg-[#F1F5F7] min-h-[260px]">
                  {doc.portraitPath ? (
                    <ResilientImage
                      src={doc.portraitPath}
                      alt={`${doc.name} – ${doc.designation} at FLOSS Dental Janakpuri`}
                      aspectClass="aspect-[3/4]"
                      className="w-full h-full object-cover"
                      fallbackTitle={doc.name}
                    />
                  ) : (
                    <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F1F5F7] to-[#E6EEF2]">
                      <div className="w-20 h-20 rounded-full bg-[#142B45] text-[#C8AE83] font-[Manrope] text-2xl font-bold flex items-center justify-center mb-4">
                        CMA
                      </div>
                      <span className="text-xs font-medium text-[#142B45]/80 max-w-[20ch]">
                        {doc.portraitNote}
                      </span>
                    </div>
                  )}
                </div>

                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-[#2A9D98]">{doc.designation}</p>
                      <h3 className="font-[Manrope] text-2xl font-bold text-[#142B45] mt-1">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-[#263442]/70 mt-1">{doc.experienceStatement}</p>
                    </div>

                    <div className="text-xs text-[#263442]/80 space-y-1">
                      {doc.qualifications.map((q) => (
                        <p key={q} className="font-medium">
                          {q}
                        </p>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#263442]/10">
                      <p className="text-xs font-semibold text-[#142B45] mb-1.5">Focus Areas</p>
                      <p className="text-xs sm:text-sm text-[#263442]/80 leading-relaxed">
                        {doc.specialisations.slice(0, 4).join(' · ')}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/doctors#${doc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#142B45] hover:text-[#2A9D98] transition-colors"
                  >
                    <span>View Profile &amp; Credentials</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose FLOSS Dental */}
      <section className="py-16 lg:py-24 bg-[#142B45] text-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#C8AE83]">Clinical Standards</p>
            <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold text-white">
              Why Patients Trust FLOSS Dental Janakpuri
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3"
              >
                <span className="font-mono text-xs font-medium text-[#C8AE83] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="font-[Manrope] text-xl font-bold text-white">{pillar.title}</h3>
                <p className="text-sm text-[#FAFBFC]/80 leading-relaxed tracking-[0.01em]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Smile Transformation & Cosmetic Planning Section */}
      <section className="py-16 lg:py-24 bg-[#FAFBFC] border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#263442]/12 bg-[#F1F5F7]">
              <ResilientImage
                src={CLINIC_ASSETS.cosmeticShadeGuide}
                alt="Ceramic dental shade guide and consultation surface at FLOSS Dental Janakpuri"
                aspectClass="aspect-[4/3]"
                className="w-full h-full object-cover"
                fallbackTitle="Smile Design & Shade Consultation"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-sm font-semibold text-[#2A9D98]">Cosmetic Dentistry</p>
              <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold text-[#142B45]">
                Thoughtful Smile Makeovers Built on Natural Proportions
              </h2>
              <p className="text-base text-[#263442]/85 leading-relaxed">
                Whether considering conservative whitening, composite edge bonding, clear aligners,
                or layered porcelain veneers, our cosmetic planning starts with gum health, enamel
                preservation, and balanced bite function.
              </p>

              {/* Authorised Clinical Gallery Placeholder Frame — Zero Fabricated Before/After Photos */}
              <div className="p-5 rounded-xl bg-[#F1F5F7] border border-[#263442]/10 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#142B45]">
                  <Stethoscope className="w-4 h-4 text-[#2A9D98]" />
                  <span>Authorised Clinical Case Portfolio</span>
                </div>
                <p className="text-xs sm:text-sm text-[#263442]/75 leading-relaxed">
                  Clinical before-and-after case comparisons are displayed exclusively after verified
                  written patient consent. Ask during your consultation to review anonymised clinical
                  planning examples relevant to your goals.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/treatments/smile-makeovers"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
                >
                  <span>Explore Smile Makeovers</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/treatments/clear-aligners"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#142B45] bg-white border border-[#263442]/15 hover:bg-[#F1F5F7] rounded-lg transition-colors"
                >
                  <span>Clear Aligners</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Patient Testimonials Carousel (Strictly Non-Fabricated Verified Review Slots) */}
      <section className="py-16 lg:py-24 bg-[#F1F5F7] border-b border-[#263442]/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#2A9D98]">Patient Feedback</p>
              <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45]">
                Verified Patient Reviews
              </h2>
              <p className="text-sm text-[#263442]/75">
                Externally reported 4.9-star rating across patient platforms (verify prior to
                publication).
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() =>
                  setReviewIdx((i) => (i - 1 + VERIFIED_REVIEW_SLOTS.length) % VERIFIED_REVIEW_SLOTS.length)
                }
                className="w-10 h-10 rounded-lg bg-white border border-[#263442]/15 flex items-center justify-center text-[#142B45] hover:bg-[#FAFBFC] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => setReviewIdx((i) => (i + 1) % VERIFIED_REVIEW_SLOTS.length)}
                className="w-10 h-10 rounded-lg bg-white border border-[#263442]/15 flex items-center justify-center text-[#142B45] hover:bg-[#FAFBFC] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#263442]/12 rounded-2xl p-6 sm:p-10 space-y-4">
            <div className="text-xs font-semibold text-[#2A9D98]">
              {VERIFIED_REVIEW_SLOTS[reviewIdx].slotLabel}
            </div>
            <blockquote className="font-[Manrope] text-lg sm:text-2xl font-medium text-[#142B45] leading-relaxed">
              “{VERIFIED_REVIEW_SLOTS[reviewIdx].quote}”
            </blockquote>
            <p className="text-xs sm:text-sm text-[#263442]/70 pt-2 border-t border-[#263442]/10">
              {VERIFIED_REVIEW_SLOTS[reviewIdx].attribution}
            </p>
          </div>
        </div>
      </section>

      {/* 9. Appointment CTA Section */}
      <section className="py-16 lg:py-24 bg-[#FAFBFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#142B45] text-white rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#C8AE83]">Book Your Visit</p>
              <h2 className="font-[Manrope] text-3xl sm:text-4xl font-bold text-white leading-tight">
                Take the First Step Towards a Healthier Smile.
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
                Consultations available daily from 9:00 AM – 8:00 PM across both A1B Block and C2A
                Block clinics in Janakpuri, New Delhi.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
              <Link
                to="/contact#appointment-form"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#142B45] bg-[#C8AE83] hover:bg-[#d4bc94] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Book an Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="flex flex-wrap gap-3">
                <a
                  href={CLINIC_BRANCHES[0].whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#2A9D98]" />
                  <span>WhatsApp A1B</span>
                </a>
                <a
                  href={CLINIC_BRANCHES[1].phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium font-mono tabular-nums text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C8AE83]" />
                  <span>+91 86905 90009</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
