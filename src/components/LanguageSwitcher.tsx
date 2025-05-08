'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from '@/navigation'
import { useTransition } from 'react'
import { pathnames } from '@/i18n'

export default function LanguageSwitcher() {
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const switchLocale = (newLocale: string) => {
    startTransition(() => {
      // Find the matching pathname configuration
      let pathnameKey = pathname

      // Handle root path
      if (pathname === '/') {
        router.push('/', { locale: newLocale })
        return
      }

      // For other paths, find the matching pathname key
      for (const [key, value] of Object.entries(pathnames)) {
        if (typeof value === 'object') {
          // If the current locale's path matches the current pathname
          if (value[locale as keyof typeof value] === pathname) {
            pathnameKey = key
            break
          }
        }
      }

      router.push(pathnameKey, { locale: newLocale })
    })
  }

  return (
    <div className="flex items-center space-x-2">
      <button
        className={`text-sm font-medium ${locale === 'ko' ? 'text-primary' : 'text-muted-foreground hover:text-primary'} transition-colors`}
        onClick={() => switchLocale('ko')}
        disabled={isPending || locale === 'ko'}
      >
        한국어
      </button>
      <span className="text-muted-foreground">|</span>
      <button
        className={`text-sm font-medium ${locale === 'en' ? 'text-primary' : 'text-muted-foreground hover:text-primary'} transition-colors`}
        onClick={() => switchLocale('en')}
        disabled={isPending || locale === 'en'}
      >
        English
      </button>
    </div>
  )
}
