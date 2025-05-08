'use client'

import { useEffect } from 'react';
import { defaultLocale, locales } from '@/i18n';
import { useRouter } from '@/navigation';
import { Spinner } from '@/components/ui/Spinner';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Get the user's preferred language from the browser
    const getUserLanguage = () => {
      try {
        // Get the browser's language preferences
        const browserLanguages = navigator.languages || [navigator.language];

        // Extract the base language codes (e.g., 'en' from 'en-US')
        const languageCodes = browserLanguages.map(lang => lang.split('-')[0]);

        // Find the first supported language
        const preferredLanguage = languageCodes.find(lang => 
          locales.includes(lang)
        );

        return preferredLanguage || defaultLocale;
      } catch (error) {
        console.error('Error detecting browser language:', error);
        return defaultLocale;
      }
    };

    // Get the user's preferred language and redirect
    const userLanguage = getUserLanguage();
    router.replace('/', { locale: userLanguage });
  }, [router]);

  // This component will be rendered briefly before the redirect happens
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-background to-secondary/20 px-4">
      <div className="text-center max-w-md mx-auto">
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gradient-to-r from-chart-1 to-chart-3 rounded-lg opacity-20 blur-xl"></div>
          <div className="relative bg-card p-8 rounded-lg shadow-lg">
            <div className="flex justify-center mb-6">
              <Spinner className="h-16 w-16 border-4 border-t-4 border-secondary border-t-primary" />
            </div>
            <h1 className="text-3xl font-bold mb-2">Redirecting</h1>
            <p className="text-muted-foreground">
              Please wait while we redirect you to the appropriate page...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Remove getServerSideProps as it's not compatible with static exports
