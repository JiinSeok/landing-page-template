import koMessages from '@/lib/constants/locales/ko.json'
import { createTranslator } from '@/lib/contexts/TextContext'

// Create a translator function for the Korean messages
export const t = createTranslator(koMessages)

// You can also create namespace-specific translators
export const homePageT = createTranslator(koMessages.HomePage)
export const contactPageT = createTranslator(koMessages.ContactPage)
export const stepperDialogT = createTranslator(koMessages.StepperDialog)

// Example usage:
// import { t } from '@/utils/translations'
//
// function MyComponent() {
//   return (
//     <div>
//       <h1>{t('HomePage.title')}</h1>
//       <p>{t('HomePage.description')}</p>
//     </div>
//   )
// }
//
// Or with namespace-specific translator:
// import { homePageT } from '@/utils/translations'
//
// function MyComponent() {
//   return (
//     <div>
//       <h1>{homePageT('title')}</h1>
//       <p>{homePageT('description')}</p>
//     </div>
//   )
// }