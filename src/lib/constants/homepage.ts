import koMessages from './locales/ko.json'

// CTA section text
export const CTA_TEXT = {
  CONTACT: '문의하기',
  PREVIEW: '미리보기',
}

// Demo image paths
export const DEMO_IMAGES = {
  DEMO_1: '/images/demo/examples/home-screen.svg',
  DEMO_2: '/images/demo/examples/home-screen-quick-actions.svg',
  DEMO_3: '/images/demo/examples/notifications.svg',
}

// Demo video paths
export const DEMO_VIDEOS = {
  MAIN_DEMO: '/images/demo/examples/picker.svg',
}

// Demo poster path pattern
export const DEMO_POSTER_PATH = (id: number) => `/images/demo/poster-${id}.jpg`

// Demo items for the demo showcase section
export const demoItems = [
  {
    id: 1,
    type: 'image' as const,
    src: DEMO_IMAGES.DEMO_1,
    alt: koMessages.HomePage.sections.demo.item1.alt,
    callout: koMessages.HomePage.sections.demo.item1.callout,
  },
  {
    id: 2,
    type: 'image' as const,
    src: DEMO_IMAGES.DEMO_2,
    alt: koMessages.HomePage.sections.demo.item2.alt,
    callout: koMessages.HomePage.sections.demo.item2.callout,
  },
  {
    id: 3,
    type: 'image' as const,
    src: DEMO_IMAGES.DEMO_3,
    alt: koMessages.HomePage.sections.demo.item3.alt,
    callout: koMessages.HomePage.sections.demo.item3.callout,
  },
  {
    id: 4,
    type: 'image' as const,
    src: DEMO_VIDEOS.MAIN_DEMO,
    alt: koMessages.HomePage.sections.demo.item4.alt,
    callout: koMessages.HomePage.sections.demo.item4.callout,
  },
]

// Benefits list for the benefits section
export const benefits = [
  {
    title: koMessages.HomePage.sections.benefits.productivity.title,
    description: koMessages.HomePage.sections.benefits.productivity.description,
  },
  {
    title: koMessages.HomePage.sections.benefits.costs.title,
    description: koMessages.HomePage.sections.benefits.costs.description,
  },
  {
    title: koMessages.HomePage.sections.benefits['time-to-market'].title,
    description:
      koMessages.HomePage.sections.benefits['time-to-market'].description,
  },
]

// Metrics for the benefits section
export const metrics = {
  accuracy: {
    value: '98%',
    width: '98%',
  },
  responseTime: {
    value: '120ms',
    width: '85%',
  },
  uptime: {
    value: '99.9%',
    width: '99.9%',
  },
}

// Features list for the features section
export const features = [
  {
    title: koMessages.HomePage.sections.features['model-management'].title,
    description:
      koMessages.HomePage.sections.features['model-management'].description,
    icon: '🤖',
  },
  {
    title: koMessages.HomePage.sections.features.analytics.title,
    description: koMessages.HomePage.sections.features.analytics.description,
    icon: '📊',
  },
  {
    title: koMessages.HomePage.sections.features.infrastructure.title,
    description:
      koMessages.HomePage.sections.features.infrastructure.description,
    icon: '☁️',
  },
  {
    title: koMessages.HomePage.sections.features.collaboration.title,
    description:
      koMessages.HomePage.sections.features.collaboration.description,
    icon: '👥',
  },
  {
    title: koMessages.HomePage.sections.features.api.title,
    description: koMessages.HomePage.sections.features.api.description,
    icon: '🔌',
  },
  {
    title: koMessages.HomePage.sections.features.security.title,
    description: koMessages.HomePage.sections.features.security.description,
    icon: '🔒',
  },
]
