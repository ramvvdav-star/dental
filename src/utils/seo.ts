import { useEffect } from 'react';
import { CLINIC_BRANCHES, CLINIC_CONTACT } from '../data/clinicInfo.ts';

export interface PageMetaConfig {
  title: string;
  description: string;
  canonicalPath: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageMeta({ title, description, canonicalPath, jsonLd }: PageMetaConfig) {
  useEffect(() => {
    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);

    const origin = window.location.origin;
    const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
    const canonicalUrl = `${origin}${normalizedPath}`;
    upsertMetaTag('property', 'og:url', canonicalUrl);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'floss-structured-data';
    let ldScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!ldScript) {
        ldScript = document.createElement('script');
        ldScript.id = scriptId;
        ldScript.type = 'application/ld+json';
        document.head.appendChild(ldScript);
      }
      ldScript.textContent = JSON.stringify(jsonLd);
    } else if (ldScript) {
      ldScript.remove();
    }
  }, [title, description, canonicalPath, jsonLd]);
}

export function buildClinicJsonLd(origin = '') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: CLINIC_CONTACT.fullBrandName,
    description:
      'Specialist dental implants, oral & maxillofacial surgery, cosmetic dentistry, and comprehensive dental care in Janakpuri, New Delhi. Established in 2020 and led by Dr. Sandiip S Aroraa.',
    foundingDate: '2020',
    email: CLINIC_CONTACT.email,
    telephone: ['+918883439111', '+918690590009'],
    url: origin || undefined,
    medicalSpecialty: ['OralSurgery', 'Dentistry'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '20:00',
      },
    ],
    department: CLINIC_BRANCHES.map((branch) => ({
      '@type': 'Dentist',
      name: branch.title,
      telephone: branch.phoneDisplay,
      address: {
        '@type': 'PostalAddress',
        streetAddress: `${branch.addressLine1}, ${branch.landmark}`,
        addressLocality: 'Janakpuri',
        addressRegion: 'New Delhi',
        addressCountry: 'IN',
      },
    })),
    founder: {
      '@type': 'Person',
      name: 'Dr. Sandiip S Aroraa',
      jobTitle: 'Founder & Chief Surgeon',
      description: 'BDS, MDS – Oral & Maxillofacial Surgery, Fellowship in Cleft & Craniofacial Surgery',
    },
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
