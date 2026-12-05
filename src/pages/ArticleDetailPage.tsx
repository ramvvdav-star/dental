import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Info } from 'lucide-react';
import { EDUCATIONAL_ARTICLES } from '../data/resources.ts';
import { usePageMeta } from '../utils/seo.ts';
import { NotFoundPage } from './NotFoundPage.tsx';

export function ArticleDetailPage() {
  const { slug = '' } = useParams();
  const article = EDUCATIONAL_ARTICLES.find((a) => a.slug === slug);

  usePageMeta({
    title: article
      ? `${article.title} | FLOSS Dental Janakpuri`
      : 'Article Not Found | FLOSS Dental',
    description: article ? article.excerpt : 'Patient education article not found.',
    canonicalPath: article ? `/resources/${article.slug}` : '/resources',
  });

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <article className="bg-[#FAFBFC] py-12 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8">
        <Link
          to="/resources"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2A9D98] hover:text-[#142B45] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Patient Resources</span>
        </Link>

        <header className="space-y-4 border-b border-[#263442]/12 pb-8">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-[#263442]/70">
            <span className="font-semibold text-[#2A9D98]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>Patient Education</span>
          </div>
          <h1 className="font-[Manrope] text-3xl sm:text-4xl font-bold text-[#142B45] leading-tight">
            {article.title}
          </h1>
          <p className="text-base sm:text-lg text-[#263442]/80 leading-relaxed">
            {article.excerpt}
          </p>
        </header>

        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-2.5">
              <h2 className="font-[Manrope] text-xl sm:text-2xl font-bold text-[#142B45]">
                {section.heading}
              </h2>
              <p className="text-base text-[#263442]/85 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>

        <div className="p-5 rounded-xl bg-white border border-[#263442]/12 text-xs sm:text-sm text-[#263442]/75 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#2A9D98] shrink-0 mt-0.5" />
          <span>
            Clinical review notice: This educational overview should be reviewed alongside an
            individualised consultation with a qualified dentist and does not substitute for a
            clinical diagnosis.
          </span>
        </div>

        <div className="bg-[#142B45] text-white rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-[Manrope] text-xl font-bold text-white">
              Have Questions About This Topic?
            </h3>
            <p className="text-sm text-white/80">
              Explore the related clinical page or schedule an assessment in Janakpuri.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to={`/treatments/${article.relatedTreatmentSlug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors"
            >
              <span>Treatment Info</span>
            </Link>
            <Link
              to="/contact#appointment-form"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#142B45] bg-[#C8AE83] hover:bg-[#d6bf97] rounded-lg transition-colors"
            >
              <span>Book Visit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
