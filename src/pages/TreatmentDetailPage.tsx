import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  TREATMENT_CATEGORIES,
  TREATMENTS,
  getTreatmentBySlug,
} from '../data/treatments.ts';
import { FaqAccordion } from '../components/FaqAccordion.tsx';
import { TreatmentVisual } from '../components/TreatmentVisual.tsx';
import { buildFaqJsonLd, usePageMeta } from '../utils/seo.ts';
import { NotFoundPage } from './NotFoundPage.tsx';

export function TreatmentDetailPage() {
  const { slug = '' } = useParams();
  const treatment = getTreatmentBySlug(slug);

  const category = treatment
    ? TREATMENT_CATEGORIES.find((c) => c.id === treatment.categoryId)
    : undefined;

  usePageMeta({
    title: treatment
      ? `${treatment.title} in Janakpuri | FLOSS Dental`
      : 'Treatment Not Found | FLOSS Dental Janakpuri',
    description: treatment
      ? `${treatment.shortDescription} Educational patient overview and consultation info at FLOSS Dental Janakpuri.`
      : 'Requested dental treatment overview was not found.',
    canonicalPath: treatment ? `/treatments/${treatment.slug}` : '/treatments',
    jsonLd: treatment ? buildFaqJsonLd(treatment.faqs) : undefined,
  });

  if (!treatment) {
    return <NotFoundPage />;
  }

  const related = TREATMENTS.filter(
    (t) => t.categoryId === treatment.categoryId && t.slug !== treatment.slug,
  ).slice(0, 3);

  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-white border-b border-[#263442]/10 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A9D98] hover:text-[#142B45] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Treatments</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
              {category && (
                <p className="text-xs sm:text-sm font-semibold text-[#2A9D98]">
                  {category.code}. {category.name}
                </p>
              )}
              <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45] leading-tight">
                {treatment.title}
              </h1>
              <p className="text-base sm:text-lg text-[#263442]/85 leading-relaxed">
                {treatment.introduction}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={`/contact?treatment=${encodeURIComponent(treatment.title)}#appointment-form`}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {treatment.categoryId === 'implants-surgery' &&
                  treatment.title.toLowerCase().includes('implant') && (
                    <Link
                      to="/dental-implants"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#142B45] bg-[#F1F5F7] hover:bg-[#e5edf1] rounded-lg transition-colors"
                    >
                      <span>Dental Implants Hub</span>
                    </Link>
                  )}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#263442]/12 bg-[#F1F5F7]">
              <TreatmentVisual treatment={treatment} aspectClass="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-3">
              <h2 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
                What the Treatment Involves
              </h2>
              <p className="text-base text-[#263442]/85 leading-relaxed">
                {treatment.whatItInvolves}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#263442]/10 rounded-2xl p-6 space-y-3">
                <h2 className="font-[Manrope] text-xl font-bold text-[#142B45]">
                  Common Reasons Patients May Need It
                </h2>
                <ul className="space-y-2.5 text-sm text-[#263442]/85">
                  {treatment.commonReasons.map((reason) => (
                    <li key={reason} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#263442]/10 rounded-2xl p-6 space-y-3">
                <h2 className="font-[Manrope] text-xl font-bold text-[#142B45]">
                  Potential Benefits
                </h2>
                <ul className="space-y-2.5 text-sm text-[#263442]/85">
                  {treatment.potentialBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#C8AE83] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
                General Procedure Overview
              </h2>
              <div className="space-y-3">
                {treatment.procedureOverview.map((step, index) => (
                  <div
                    key={step}
                    className="bg-white border border-[#263442]/10 rounded-xl p-5 flex items-start gap-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#2A9D98] tabular-nums pt-0.5">
                      0{index + 1}
                    </span>
                    <p className="text-sm sm:text-base text-[#263442]/85 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#F1F5F7] rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
                Aftercare &amp; Maintenance Information
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#263442]/85">
                {treatment.aftercare.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <span className="text-[#2A9D98] font-bold">·</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={treatment.faqs} />
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#263442]/12 text-xs sm:text-sm text-[#263442]/75 flex items-start gap-3">
              <Info className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
              <span>
                Educational notice: Clinical suitability, healing timelines, and individual
                outcomes vary based on oral and general health. Treatment plans are confirmed only
                after an in-clinic dental examination and clinician review.
              </span>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#142B45] text-white rounded-2xl p-6 sm:p-7 space-y-4 sticky top-24">
              <h3 className="font-[Manrope] text-xl font-bold text-white">
                Discuss {treatment.title}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Book an assessment at our A1B Block or C2A Block Janakpuri clinic to review your
                clinical options and personalised plan.
              </p>
              <Link
                to={`/contact?treatment=${encodeURIComponent(treatment.title)}#appointment-form`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#142B45] bg-[#C8AE83] hover:bg-[#d5be98] rounded-lg transition-colors"
              >
                <span>Schedule Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {related.length > 0 && (
                <div className="pt-5 border-t border-white/15 space-y-3">
                  <p className="text-xs font-semibold text-[#C8AE83]">Related Treatments</p>
                  <ul className="space-y-2 text-sm">
                    {related.map((item) => (
                      <li key={item.slug}>
                        <Link
                          to={`/treatments/${item.slug}`}
                          className="text-white/85 hover:text-white inline-flex items-center gap-1.5"
                        >
                          <span>{item.title}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#2A9D98]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
