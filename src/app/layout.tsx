import '@/app/globals.css'
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import { NavigationSkeleton } from '@/components/ui/loading/Skeleton/SkeletonKit'
import { ClientSideProviders } from '@/lib/providers/ClientSideProviders'
import { TextProvider } from '@/lib/providers/TextContext'
import { LayoutProps } from '@/lib/types'
import { cn } from '@/lib/utils/classnames'
import { Metadata } from 'next'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'NEXCA - Next Generation AI Platform',
  description:
    'NEXCA is a next-generation AI platform that helps you build, deploy, and manage AI applications.',
  keywords: 'AI, artificial intelligence, machine learning, platform, NEXCA',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
    other: {
      rel: 'mask-icon',
      url: '/favicon.svg',
    },
  },
}

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="ko">
      <body className={cn('relative min-h-screen w-full h-full bg-background')}>
        <TextProvider>
          <Suspense
            fallback={
              <header className="fixed w-full bg-background z-50 items-center justify-center">
                <NavigationSkeleton />
              </header>
            }
          >
            <header
              role="navigation"
              className={cn(
                'fixed w-full bg-background z-50 items-center justify-center',
              )}
            >
              <Navigation />
            </header>
            {children}
          </Suspense>
          <ClientSideProviders />
        </TextProvider>
        <footer role="contentinfo">
          <Footer />
        </footer>
      </body>
    </html>
  )
}
