import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../utils/seo.ts';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | FLOSS Dental Janakpuri',
    description: 'The requested page could not be found at FLOSS Dental Janakpuri.',
    canonicalPath: '/404',
  });

  return (
    <div className="min-h-[65vh] bg-[#FAFBFC] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center space-y-5 bg-white border border-[#263442]/12 rounded-2xl p-8 sm:p-10">
        <span className="font-mono text-sm font-semibold text-[#2A9D98]">404</span>
        <h1 className="font-[Manrope] text-3xl font-bold text-[#142B45]">Page Not Found</h1>
        <p className="text-sm sm:text-base text-[#263442]/80 leading-relaxed">
          The page you are looking for may have moved or does not exist. Explore our dental
          treatments or return to the homepage.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/contact#appointment-form"
            className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-[#142B45] bg-[#F1F5F7] hover:bg-[#e5edf1] rounded-lg transition-colors"
          >
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
