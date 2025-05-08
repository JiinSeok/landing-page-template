import { defaultLocale, locales } from '@/i18n'
import { headers } from 'next/headers'
import { redirect } from '@/navigation'

export default function RootPage() {
  // Get the user's preferred language from the Accept-Language header
  // This function is only called on the server
  const getUserLanguage = () => {
    try {
      const headersList = headers()
      const acceptLanguage = headersList.get('accept-language') || ''

      // Parse the Accept-Language header
      // Example: "en-US,en;q=0.9,ko;q=0.8"
      const languages = acceptLanguage.split(',').map(lang => {
        const [language, quality = 'q=1.0'] = lang.trim().split(';')
        const q = parseFloat(quality.split('=')[1])
        return { language: language.split('-')[0], q }
      })

      // Sort by quality value
      languages.sort((a, b) => b.q - a.q)

      // Find the first supported language
      const preferredLanguage = languages.find(lang => 
        locales.includes(lang.language)
      )

      return preferredLanguage ? preferredLanguage.language : defaultLocale
    } catch (error) {
      console.error('Error parsing Accept-Language header:', error)
      return defaultLocale
    }
  }

  // Get the user's preferred language
  const userLanguage = getUserLanguage()

  // Redirect to the appropriate language route
  redirect(`/${userLanguage}`)
}
