import { useState } from 'react';
import { CLINIC_BRANCHES } from '../data/clinicInfo.ts';
import { ArrowUpRight, Clock, MapPin, Navigation, Phone, MessageCircle } from 'lucide-react';

export function ClinicMapSection() {
  const [selectedId, setSelectedId] = useState<'a1b' | 'c2a'>('a1b');
  const [showLiveEmbed, setShowLiveEmbed] = useState(true);

  const activeBranch =
    CLINIC_BRANCHES.find((b) => b.id === selectedId) ?? CLINIC_BRANCHES[0];

  return (
    <div className="bg-white border border-[#263442]/12 rounded-2xl overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-[#263442]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-[Manrope] text-xl font-bold text-[#142B45]">
            Janakpuri Clinic Locations & Maps
          </h3>
          <p className="text-sm text-[#263442]/75 mt-0.5">
            Switch between our A1B Block and C2A Block clinics for verified directions.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F1F5F7] rounded-lg self-start">
          {CLINIC_BRANCHES.map((branch) => (
            <button
              key={branch.id}
              type="button"
              onClick={() => setSelectedId(branch.id)}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedId === branch.id
                  ? 'bg-white text-[#142B45] shadow-sm font-semibold'
                  : 'text-[#263442]/75 hover:text-[#142B45]'
              }`}
            >
              {branch.shortName}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-[#263442]/10 bg-[#FAFBFC]">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[#2A9D98] tracking-wide">
              {activeBranch.id === 'a1b' ? 'Location 01' : 'Location 02'}
            </span>
            <h4 className="font-[Manrope] text-lg font-bold text-[#142B45]">
              {activeBranch.title}
            </h4>
            <p className="text-sm text-[#263442]/85 leading-relaxed">
              {activeBranch.addressLine1},<br />
              {activeBranch.landmark},<br />
              {activeBranch.cityState}
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#263442]/10 text-sm">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#2A9D98] mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-[#142B45]">{activeBranch.timings}</p>
                <p className="text-xs text-[#263442]/70 mt-0.5">{activeBranch.surgicalTimingsNote}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#2A9D98] shrink-0" />
              <a
                href={activeBranch.phoneHref}
                className="font-mono tabular-nums font-medium text-[#142B45] hover:text-[#2A9D98] transition-colors"
              >
                {activeBranch.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <a
              href={activeBranch.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
            <a
              href={activeBranch.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#142B45] bg-white border border-[#263442]/15 hover:bg-[#F1F5F7] rounded-lg transition-colors"
            >
              <span>Open Map</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={activeBranch.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#2A9D98] bg-[#2A9D98]/10 hover:bg-[#2A9D98]/15 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 relative min-h-[320px] bg-[#F1F5F7] flex flex-col">
          <div className="flex items-center justify-between px-4 py-2.5 bg-white/90 border-b border-[#263442]/10 text-xs text-[#263442]/75">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#142B45]">
              <MapPin className="w-3.5 h-3.5 text-[#2A9D98]" />
              <span>{activeBranch.fullAddress}</span>
            </span>
            <button
              type="button"
              onClick={() => setShowLiveEmbed((v) => !v)}
              className="text-[#2A9D98] font-medium hover:underline shrink-0 ml-3"
            >
              {showLiveEmbed ? 'Show Pin Card' : 'Load Map Frame'}
            </button>
          </div>

          {showLiveEmbed ? (
            <iframe
              key={activeBranch.id}
              title={`Map for ${activeBranch.title}`}
              src={activeBranch.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1 min-h-[300px] border-0"
            />
          ) : (
            <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#142B45] text-white flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1 max-w-md">
                <p className="font-[Manrope] font-bold text-[#142B45]">{activeBranch.title}</p>
                <p className="text-sm text-[#263442]/80">{activeBranch.fullAddress}</p>
              </div>
              <a
                href={activeBranch.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#2A9D98] hover:bg-[#238782] rounded-lg transition-colors"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
