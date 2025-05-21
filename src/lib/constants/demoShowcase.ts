// Constants for the Demo Showcase Section

// Demo item types
export type DemoItemType = 'image' | 'video'

// Demo item interface
export interface DemoItem {
  id: number
  type: DemoItemType
  src: string
  alt: string
  callout: string
}

// Image paths
export const DEMO_IMAGES = {
  DEMO_1: '/images/demo/examples/home-screen.svg',
  DEMO_2: '/images/demo/examples/home-screen-quick-actions.svg',
  DEMO_3: '/images/demo/examples/notifications.svg',
}

// Video paths
export const DEMO_VIDEOS = {
  MAIN_DEMO: '/videos/app-demo.mp4',
}

// Poster paths
export const DEMO_POSTERS = {
  POSTER_4: '/images/demo/examples/picker.svg',
}

// Demo items data
export const DEMO_ITEMS = (homePage: any): DemoItem[] => [
  {
    id: 1,
    type: 'image',
    src: DEMO_IMAGES.DEMO_1,
    alt: homePage.sections.demo.item1.alt,
    callout: homePage.sections.demo.item1.callout,
  },
  {
    id: 2,
    type: 'image',
    src: DEMO_IMAGES.DEMO_2,
    alt: homePage.sections.demo.item2.alt,
    callout: homePage.sections.demo.item2.callout,
  },
  {
    id: 3,
    type: 'image',
    src: DEMO_IMAGES.DEMO_3,
    alt: homePage.sections.demo.item3.alt,
    callout: homePage.sections.demo.item3.callout,
  },
  {
    id: 4,
    type: 'video',
    src: DEMO_VIDEOS.MAIN_DEMO,
    alt: homePage.sections.demo.item4.alt,
    callout: homePage.sections.demo.item4.callout,
  },
]
