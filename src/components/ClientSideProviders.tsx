'use client'

import HelpFloatingButton from '@/components/ui/Button/FloatingButton/HelpFloatingButton'
import { Toaster } from 'sonner'

/**
 * ClientSideProviders component handles client-side only functionality
 * This component is rendered at the end of the body to ensure it doesn't
 * interfere with server-side rendering of the main content
 */
export function ClientSideProviders() {
  return (
    <>
      <Toaster richColors position="top-center" />
      {/* 도움말 플로팅 버튼 */}
      <nav aria-label="빠른 문의" className="fixed">
        <HelpFloatingButton />
      </nav>
    </>
  )
}
