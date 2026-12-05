import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_BRANCHES, CLINIC_CONTACT } from '../data/clinicInfo.ts';
import { AppointmentForm } from '../components/AppointmentForm.tsx';
import { ClinicMapSection } from '../components/ClinicMapSection.tsx';
import { buildClinicJsonLd, usePageMeta } from '../utils/seo.ts';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const defaultTreatment = searchParams.get('treatment') || '';
  const defaultLocation = searchParams.get('location') || '';

  usePageMeta({
    title: 'Contact & Book Appointment | FLOSS Dental Janakpuri',
    description:
      'Book an appointment at FLOSS Dental Janakpuri (A1B/126A or C2A/231A). View phone numbers (+91 88834 39111, +91 86905 90009), WhatsApp, timings, and Google Maps.',
    canonicalPath: '/contact',
    jsonLd: buildClinicJsonLd(window.location.origin),
  });

  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-white border-b border-[#263442]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 max-w-3xl">
          <p className="text-sm font-semibold text-[#2A9D98]">Contact &amp; Appointments</p>
          <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45]">
            Visit Either FLOSS Dental Clinic in Janakpuri
          </h1>
          <p className="text-base sm:text-lg text-[#263442]/80 leading-relaxed">
            Schedule your consultation online, call our clinic desk directly, or message us on
            WhatsApp.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Clinic Info + Form Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              {CLINIC_BRANCHES.map((branch, idx) => (
                <div
                  key={branch.id}
                  className="bg-white border border-[#263442]/12 rounded-2xl p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#2A9D98] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-[#2A9D98]">
                        Clinic Location 0{idx + 1}
                      </span>
                      <h2 className="font-[Manrope] text-lg font-bold text-[#142B45] mt-0.5">
                        {branch.title}
                      </h2>
                      <p className="text-sm text-[#263442]/85 mt-1 leading-relaxed">
                        {branch.addressLine1}, {branch.landmark}, {branch.cityState}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#263442]/10">
                    <a
                      href={branch.phoneHref}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold font-mono tabular-nums text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{branch.phoneDisplay}</span>
                    </a>
                    <a
                      href={branch.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#142B45] bg-[#F1F5F7] hover:bg-[#e5edf1] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#2A9D98]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}

              <div className="bg-[#F1F5F7] rounded-2xl p-6 space-y-3 text-sm text-[#263442]/85">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#2A9D98] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#142B45]">
                      Reported Hours: {CLINIC_CONTACT.reportedTimings}
                    </p>
                    <p className="text-xs text-[#263442]/75 mt-1 leading-relaxed">
                      {CLINIC_CONTACT.timingDisclaimer}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-2 border-t border-[#263442]/10">
                  <Mail className="w-4 h-4 text-[#2A9D98] shrink-0" />
                  <a
                    href={CLINIC_CONTACT.emailHref}
                    className="font-medium text-[#142B45] hover:text-[#2A9D98] transition-colors"
                  >
                    {CLINIC_CONTACT.email}
                  </a>
                </div>
              </div>
            </div>

            <div id="appointment-form" className="lg:col-span-7 scroll-mt-24">
              <AppointmentForm
                defaultLocation={defaultLocation}
                defaultTreatment={defaultTreatment}
              />
            </div>
          </div>

          {/* Interactive Clinic Map Locator */}
          <ClinicMapSection />
        </div>
      </section>
    </div>
  );
}
