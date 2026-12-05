import { Link } from 'react-router-dom';
import { CLINIC_BRANCHES, CLINIC_CONTACT } from '../data/clinicInfo.ts';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#142B45] text-[#FAFBFC] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="font-[Manrope] text-xl font-bold tracking-tight text-white">
                FLOSS Dental Janakpuri
              </span>
            </Link>
            <p className="text-sm text-[#FAFBFC]/80 leading-relaxed max-w-sm tracking-[0.01em]">
              Established in 2020 and led by Dr. Sandiip S Aroraa (MDS – Oral & Maxillofacial
              Surgery). Specialist dental implantology, oral surgery, and comprehensive family
              dental care in Janakpuri, New Delhi.
            </p>
            <div className="pt-2 space-y-2 text-sm text-[#FAFBFC]/85">
              <a
                href={CLINIC_CONTACT.emailHref}
                className="inline-flex items-center gap-2 hover:text-[#C8AE83] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#C8AE83] shrink-0" />
                <span>{CLINIC_CONTACT.email}</span>
              </a>
              <p className="text-xs text-[#FAFBFC]/65 leading-relaxed">
                Reported Hours: {CLINIC_CONTACT.reportedTimings}.{' '}
                {CLINIC_CONTACT.timingDisclaimer}
              </p>
            </div>
          </div>

          {/* Clinic Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-[#C8AE83] tracking-wide">Clinic</h2>
            <ul className="space-y-2.5 text-sm text-[#FAFBFC]/80">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/dental-implants" className="hover:text-white transition-colors">
                  Dental Implants
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-white transition-colors">
                  All Treatments
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">
                  Patient Resources
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Clinic Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Location 1 & Location 2 */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CLINIC_BRANCHES.map((branch) => (
              <div
                key={branch.id}
                className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-3"
              >
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#2A9D98] mt-1 shrink-0" />
                  <div>
                    <h3 className="text-sm font-semibold text-white">{branch.shortName}</h3>
                    <p className="text-xs text-[#FAFBFC]/75 mt-1 leading-relaxed">
                      {branch.addressLine1}, {branch.landmark}, {branch.cityState}
                    </p>
                  </div>
                </div>
                <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                  <a
                    href={branch.phoneHref}
                    className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#FAFBFC] hover:text-[#C8AE83] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#2A9D98]" />
                    <span>{branch.phoneDisplay}</span>
                  </a>
                  <a
                    href={branch.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C8AE83] hover:underline"
                  >
                    <span>Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAFBFC]/65">
          <p>
            © {new Date().getFullYear()} FLOSS Dental Janakpuri. Patient education content is
            intended for general guidance and does not replace an in-clinic diagnosis.
          </p>
          <div className="flex items-center gap-5 shrink-0">
            <Link to="/contact#appointment-form" className="hover:text-white transition-colors">
              Book Appointment
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors">
              Staff Appointments Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
