import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Info, Search } from 'lucide-react';
import {
  EDUCATIONAL_ARTICLES,
  GENERAL_FAQS,
  PATIENT_GUIDES,
} from '../data/resources.ts';
import { FaqAccordion } from '../components/FaqAccordion.tsx';
import { buildFaqJsonLd, usePageMeta } from '../utils/seo.ts';

export function ResourcesPage() {
  usePageMeta({
    title: 'Patient Education & Dental Guides | FLOSS Dental Janakpuri',
    description:
      'Read patient-friendly dental guides, post-treatment care instructions, FAQs, and articles on implants, root canals, wisdom teeth, gum health, and pediatric care.',
    canonicalPath: '/resources',
    jsonLd: buildFaqJsonLd(GENERAL_FAQS),
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuideId, setSelectedGuideId] = useState<string>('all');

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PATIENT_GUIDES.filter(
      (g) =>
        (selectedGuideId === 'all' || g.id === selectedGuideId) &&
        (!q ||
          g.title.toLowerCase().includes(q) ||
          g.summary.toLowerCase().includes(q) ||
          g.keyPoints.some((k) => k.toLowerCase().includes(q))),
    );
  }, [searchQuery, selectedGuideId]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EDUCATIONAL_ARTICLES.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q),
    );
  }, [searchQuery]);

  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-white border-b border-[#263442]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#2A9D98]">Patient Education Hub</p>
            <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45]">
              Guides, Articles &amp; Post-Treatment Care
            </h1>
            <p className="text-base sm:text-lg text-[#263442]/80 leading-relaxed">
              Clear, accessible clinical information prepared to help patients and families
              understand dental visits, oral hygiene, and recovery care.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
            <div className="relative w-full md:max-w-md">
              <Search className="w-4 h-4 text-[#263442]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search guides, implants, wisdom tooth, gums..."
                aria-label="Search patient education resources"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
              />
            </div>

            <div className="text-xs text-[#263442]/70 flex items-center gap-2">
              <Info className="w-4 h-4 text-[#2A9D98] shrink-0" />
              <span>All medical articles are subject to review by a qualified dentist.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Guides */}
      <section className="py-14 lg:py-20 border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#142B45]">
                Practical Patient Guides
              </h2>
              <p className="text-sm text-[#263442]/75">
                Quick-reference preparation and aftercare checklists.
              </p>
            </div>

            <select
              value={selectedGuideId}
              onChange={(e) => setSelectedGuideId(e.target.value)}
              aria-label="Filter patient guides"
              className="px-3.5 py-2 text-sm bg-white border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
            >
              <option value="all">All Guides (8)</option>
              {PATIENT_GUIDES.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredGuides.map((guide) => (
              <article
                key={guide.id}
                className="bg-white border border-[#263442]/10 rounded-2xl p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#2A9D98]">{guide.category}</div>
                  <h3 className="font-[Manrope] text-lg font-bold text-[#142B45]">
                    {guide.title}
                  </h3>
                  <p className="text-sm text-[#263442]/80 leading-relaxed">{guide.summary}</p>
                  <ul className="space-y-2 pt-2 border-t border-[#263442]/10 text-xs sm:text-sm text-[#263442]/85">
                    {guide.keyPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Articles / Blog */}
      <section className="py-14 lg:py-20 bg-[#F1F5F7] border-b border-[#263442]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1">
            <h2 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#142B45]">
              Educational Articles
            </h2>
            <p className="text-sm text-[#263442]/75">
              In-depth patient articles explaining common procedures and preventive habits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white border border-[#263442]/10 rounded-2xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#263442]/65">
                    <span className="font-semibold text-[#2A9D98]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-[Manrope] text-xl font-bold text-[#142B45] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#263442]/80 leading-relaxed">{article.excerpt}</p>
                </div>

                <Link
                  to={`/resources/${article.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#142B45] hover:text-[#2A9D98] transition-colors pt-2"
                >
                  <BookOpen className="w-4 h-4 text-[#2A9D98]" />
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* General FAQs */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#142B45]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#263442]/75">
              Answers about clinic timings, locations, appointments, and clinical approach.
            </p>
          </div>
          <FaqAccordion items={GENERAL_FAQS} />
        </div>
      </section>
    </div>
  );
}
