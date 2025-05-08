import { ClientSideSetUp } from '@/app/ClientSideSetUp'
import '@/app/globals.css'
import { Spinner } from '@/components/ui/Spinner'
import { cn } from '@/lib/utils/classnames'
import { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ReactNode, Suspense } from 'react'

const inter = Inter({ subsets: ['latin'] })
export const metadata: Metadata = {
  title: 'NEXCA - Next Generation Cost Analytic AI',
  description: 'NEXCA is a next-generation AI platform that helps you build, deploy, and manage AI applications.',
  keywords: 'AI, artificial intelligence, machine learning, platform, NEXCA',
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="ko">
      <body className={cn(inter.className, 'min-h-screen w-full bg-background')}>
        <ClientSideSetUp>
          <Suspense fallback={<Spinner />}>
            {children}
          </Suspense>
        </ClientSideSetUp>
      </body>
    </html>
  )
}
