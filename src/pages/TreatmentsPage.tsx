import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import {
  TREATMENT_CATEGORIES,
  TREATMENTS,
  type TreatmentCategoryId,
} from '../data/treatments.ts';
import { TreatmentVisual } from '../components/TreatmentVisual.tsx';
import { usePageMeta } from '../utils/seo.ts';

export function TreatmentsPage() {
  usePageMeta({
    title: 'Dental Treatments & Oral Surgery | FLOSS Dental Janakpuri',
    description:
      'Explore all dental treatments at FLOSS Dental Janakpuri—dental implants, wisdom tooth surgery, root canals, smile makeovers, braces, clear aligners, oral screening, and pediatric dentistry.',
    canonicalPath: '/treatments',
  });

  const [selectedCategory, setSelectedCategory] = useState<'all' | TreatmentCategoryId>('all');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TREATMENT_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory,
    )
      .map((cat) => ({
        ...cat,
        items: TREATMENTS.filter(
          (t) =>
            t.categoryId === cat.id &&
            (!q ||
              t.title.toLowerCase().includes(q) ||
              t.shortDescription.toLowerCase().includes(q)),
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <div className="bg-[#FAFBFC]">
      <section className="bg-white border-b border-[#263442]/10 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold text-[#2A9D98]">Treatment Directory</p>
            <h1 className="font-[Manrope] text-3xl sm:text-5xl font-bold text-[#142B45]">
              Comprehensive Dental &amp; Maxillofacial Services
            </h1>
            <p className="text-base sm:text-lg text-[#263442]/80 leading-relaxed">
              Select a treatment below to read what the procedure involves, common clinical
              indications, recovery guidance, and answers to frequent patient questions.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F1F5F7] rounded-xl">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  selectedCategory === 'all'
                    ? 'bg-white text-[#142B45] shadow-sm font-semibold'
                    : 'text-[#263442]/75 hover:text-[#142B45]'
                }`}
              >
                All Categories
              </button>
              {TREATMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                    selectedCategory === cat.id
                      ? 'bg-white text-[#142B45] shadow-sm font-semibold'
                      : 'text-[#263442]/75 hover:text-[#142B45]'
                  }`}
                >
                  {cat.shortName}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#263442]/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search treatments..."
                aria-label="Search dental treatments"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredCategories.length === 0 ? (
            <div className="bg-white border border-[#263442]/12 rounded-2xl p-10 text-center space-y-3">
              <p className="font-[Manrope] text-lg font-bold text-[#142B45]">
                No treatments matched “{query}”
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 text-sm font-semibold text-[#2A9D98] hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredCategories.map((cat) => (
              <div key={cat.id} className="space-y-6">
                <div className="border-b border-[#263442]/12 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono font-semibold text-[#2A9D98]">
                      Category {cat.code}
                    </span>
                    <h2 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#142B45] mt-1">
                      {cat.name}
                    </h2>
                  </div>
                  <p className="text-sm text-[#263442]/75 max-w-xl">{cat.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cat.items.map((item) => (
                    <article
                      key={item.slug}
                      className="group bg-white border border-[#263442]/10 rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <TreatmentVisual treatment={item} aspectClass="aspect-[16/10]" />
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <h3 className="font-[Manrope] text-lg font-bold text-[#142B45]">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#263442]/80 leading-relaxed">
                            {item.shortDescription}
                          </p>
                        </div>
                        <Link
                          to={`/treatments/${item.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A9D98] group-hover:text-[#142B45] transition-colors"
                        >
                          <span>Read Clinical Overview</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
