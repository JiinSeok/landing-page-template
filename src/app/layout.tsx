import '@/app/globals.css'
import { ClientSideProviders } from '@/components/ClientSideProviders'
import { Spinner } from '@/components/ui/Spinner'
import { TextProvider } from '@/lib/contexts/TextContext'
import { LayoutProps } from '@/lib/types/types'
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
      <body className={cn('min-h-screen w-full bg-background')}>
        <TextProvider>
          <Suspense fallback={<Spinner />}>{children}</Suspense>
          <ClientSideProviders />
        </TextProvider>
      </body>
    </html>
  )
}
