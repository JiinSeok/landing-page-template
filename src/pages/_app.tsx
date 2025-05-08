import "@/styles/globals.css";
import { ClientSideSetUp } from "./ClientSideSetUp";
import { Spinner } from "@/components/ui/Spinner";
import { cn } from "@/lib/utils/classnames";
import type { AppProps } from "next/app";
import { Inter } from "next/font/google";
import { Suspense, useEffect, useState } from "react";
import Head from "next/head";
import { IntlProvider } from "@/providers";
import { defaultLocale, locales } from "@/i18n";

const inter = Inter({ subsets: ["latin"] });

export default function App({ Component, pageProps, router }: AppProps) {
  const [locale, setLocale] = useState<string>(defaultLocale);

  // Detect locale from URL on client side
  useEffect(() => {
    const path = window.location.pathname;
    const segments = path.split('/');
    const firstSegment = segments[1] || '';

    if (locales.includes(firstSegment)) {
      setLocale(firstSegment);
    } else {
      setLocale(defaultLocale);
    }
  }, [router.asPath]);

  return (
    <>
      <Head>
        <title>NEXCA - Next Generation Cost Analytic AI</title>
        <meta name="description" content="NEXCA is a next-generation AI platform that helps you build, deploy, and manage AI applications." />
        <meta name="keywords" content="AI, artificial intelligence, machine learning, platform, NEXCA" />
      </Head>
      <div className={cn(inter.className, "min-h-screen w-full bg-background")}>
        <IntlProvider locale={locale}>
          <ClientSideSetUp>
            <Suspense fallback={<Spinner />}>
              <Component {...pageProps} />
            </Suspense>
          </ClientSideSetUp>
        </IntlProvider>
      </div>
    </>
  );
}
