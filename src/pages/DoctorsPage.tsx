import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Info } from 'lucide-react';
import { DOCTORS } from '../data/clinicInfo.ts';
import { ResilientImage } from '../components/ResilientImage.tsx';
import { usePageMeta } from '../utils/seo.ts';

export function DoctorsPage() {
  usePageMeta({
    title: 'Our Doctors | Dr. Sandiip S Aroraa & Dr. Charu M Aroraa | FLOSS Dental',
    description:
      'Meet Dr. Sandiip S Aroraa (BDS, MDS – Oral & Maxillofacial Surgery, Fellowship in Cleft & Craniofacial Surgery) and Dr. Charu M Aroraa at FLOSS Dental Janakpuri.',
    canonicalPath: '/doctors',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Physician',
      name: 'Dr. Sandiip S Aroraa',
      jobTitle: 'Founder & Chief Surgeon',
      medicalSpecialty: 'Oral and Maxillofacial Surgery',
      description:
        'BDS, MDS – Oral & Maxillofacial Surgery, Fellowship in Cleft & Craniofacial Surgery with over 17 years of clinical experience.',
    },
  });

  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-white border-b border-[#263442]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-4">
          <p className="text-sm font-semibold text-[#2A9D98]">Our Medical Team</p>
          <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45] leading-tight">
            Experienced Clinical Leadership in Janakpuri
          </h1>
          <p className="text-base sm:text-lg text-[#263442]/80 leading-relaxed">
            FLOSS Dental Janakpuri brings together specialist oral and maxillofacial surgical
            expertise alongside attentive, comfort-focused patient care.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {DOCTORS.map((doc) => (
            <article
              key={doc.slug}
              id={doc.slug}
              className="bg-white border border-[#263442]/12 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-4 bg-[#F1F5F7] flex flex-col">
                {doc.portraitPath ? (
                  <div className="flex-1 min-h-[340px]">
                    <ResilientImage
                      src={doc.portraitPath}
                      alt={`${doc.name} – ${doc.designation}`}
                      aspectClass="aspect-[3/4]"
                      className="w-full h-full object-cover"
                      fallbackTitle={doc.name}
                    />
                  </div>
                ) : (
                  <div className="flex-1 min-h-[340px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F1F5F7] to-[#E6EEF2]">
                    <div className="w-24 h-24 rounded-full bg-[#142B45] text-[#C8AE83] font-[Manrope] text-3xl font-bold flex items-center justify-center mb-4">
                      CMA
                    </div>
                    <p className="font-[Manrope] font-bold text-[#142B45]">{doc.name}</p>
                    <p className="text-xs text-[#263442]/75 mt-1 max-w-[24ch]">{doc.portraitNote}</p>
                  </div>
                )}
              </div>

              <div className="lg:col-span-8 p-7 sm:p-10 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#263442]/10 pb-6">
                  <div>
                    <p className="text-sm font-semibold text-[#2A9D98]">{doc.designation}</p>
                    <h2 className="font-[Manrope] text-3xl font-bold text-[#142B45] mt-1">
                      {doc.name}
                    </h2>
                    <p className="text-sm text-[#263442]/75 mt-1">{doc.experienceStatement}</p>
                  </div>
                  <Link
                    to="/contact#appointment-form"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Request Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h3 className="inline-flex items-center gap-2 text-sm font-bold text-[#142B45]">
                      <Award className="w-4 h-4 text-[#C8AE83]" />
                      <span>Qualifications</span>
                    </h3>
                    <ul className="space-y-2 text-sm text-[#263442]/85">
                      {doc.qualifications.map((q) => (
                        <li key={q} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-sm font-bold text-[#142B45]">Areas of Expertise</h3>
                    <ul className="grid grid-cols-1 gap-1.5 text-sm text-[#263442]/85">
                      {doc.specialisations.map((spec) => (
                        <li key={spec} className="flex items-start gap-2">
                          <span className="text-[#2A9D98] font-bold">·</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-[#263442]/10">
                  <h3 className="text-sm font-bold text-[#142B45]">Clinical Biography</h3>
                  {doc.biography.map((para) => (
                    <p key={para} className="text-sm sm:text-base text-[#263442]/85 leading-relaxed">
                      {para}
                    </p>
                  ))}
                </div>

                {doc.hospitalAssociationsNote && (
                  <div className="p-4 rounded-xl bg-[#F1F5F7] text-xs sm:text-sm text-[#263442]/80 flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
                    <span>{doc.hospitalAssociationsNote}</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
