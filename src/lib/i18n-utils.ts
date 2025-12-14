// Utility file for i18n helpers
// You can use useTranslations hook in client components
// and getTranslations in server components

export { useTranslations, useLocale } from 'next-intl';
export { getTranslations, getLocale } from 'next-intl/server';

// Re-export navigation utilities for convenience
export { Link, redirect, usePathname, useRouter, getPathname } from '@/i18n/navigation';
export { routing } from '@/i18n/routing';

