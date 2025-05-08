import { createLocalizedPathnamesNavigation } from 'next-intl/navigation';

// Define the supported languages
export const locales = ['en', 'ko'];
export const defaultLocale = 'ko';

// Define the pathname structure for each locale
export const pathnames = {
  '/': '/',
  '/sign-in': {
    en: '/sign-in',
    ko: '/sign-in',
  },
  // Add other routes as needed
};

// Create localized pathnames configuration
export const { Link, redirect, usePathname, useRouter } = createLocalizedPathnamesNavigation({
  locales,
  pathnames,
});

// This is the configuration for next-intl
export async function getMessages(locale: string) {
  return (await import(`./constants/locales/${locale}.json`)).default;
}
