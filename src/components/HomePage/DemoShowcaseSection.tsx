'use client'

import { Container } from '@/components/ui/containers/ContainerKit'
import DemoShowcase from '@/components/ui/containers/SliderKit'
import koMessages from '@/lib/constants/locales/ko.json'
/**
 * 데모 쇼케이스 섹션 컴포넌트
 *
 * 앱의 데모 영상이나 애니메이션 이미지를 롤링 배너 형태로 보여주는 섹션입니다.
 * 이미지의 비율을 고정하여 화면 크기에 따라 찌그러지지 않도록 구현했습니다.
 * Compound Component 패턴을 사용하여 UI 요소를 재사용 가능한 컴포넌트로 분리했습니다.
 * 제품 소개와 사용자 경험 여정을 설명하는 콜아웃을 추가했습니다.
 */
import { JSX } from 'react'

// 데모 아이템 타입 정의
type DemoItemType = 'image' | 'video'

// 데모 아이템 인터페이스 정의
interface DemoItem {
  id: number
  type: DemoItemType
  src: string
  alt: string
  callout: string
}

// 다국어 지원을 위한 JSON 직접 접근
const homePage = koMessages.HomePage

// 데모 이미지/영상 데이터
const demoItems: DemoItem[] = [
  {
    id: 1,
    type: 'image',
    src: '/images/demo/app-demo-1.png',
    alt: homePage.sections.demo.item1.alt,
    callout: homePage.sections.demo.item1.callout,
  },
  {
    id: 2,
    type: 'image',
    src: '/images/demo/app-demo-2.png',
    alt: homePage.sections.demo.item2.alt,
    callout: homePage.sections.demo.item2.callout,
  },
  {
    id: 3,
    type: 'image',
    src: '/images/demo/app-demo-3.png',
    alt: homePage.sections.demo.item3.alt,
    callout: homePage.sections.demo.item3.callout,
  },
  {
    id: 4,
    type: 'video',
    src: '/videos/app-demo.mp4',
    alt: homePage.sections.demo.item4.alt,
    callout: homePage.sections.demo.item4.callout,
  },
]

export default function DemoShowcaseSection(): JSX.Element {
  return (
    <>
      <Container aria-labelledby="demo-heading" className={'w-full max-w-none'}>
        {/* 섹션 헤더 */}
        <Container.SectionHeader
          title={homePage.sections.demo.title}
          description={`${homePage.sections.demo.description}\n${homePage.sections.demo.introduction}`}
          id="demo-heading"
        />
        {/* 데모 슬라이더 */}
        <DemoShowcase autoSlideInterval={2000} className={'pb-1'}>
          <DemoShowcase.Slider
            aria-labelledby="user-journey-heading"
            className={''}
          >
            {demoItems.map((item: DemoItem) => (
              <DemoShowcase.SliderItem key={item.id} className={'py-5 pb-20'}>
                <figure className="relative h-full">
                  {item.type === 'image' ? (
                    <DemoShowcase.Image
                      src={item.src}
                      alt={item.alt}
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 70vw, 50vw"
                    />
                  ) : (
                    <DemoShowcase.Video
                      src={item.src}
                      title={item.alt}
                      ariaLabel={item.alt}
                      poster={`/images/demo/poster-${item.id}.jpg`}
                    />
                  )}

                  {/* 콜아웃 */}
                  {/*<figcaption className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/90 dark:bg-gray-800/90 p-4 rounded-lg shadow-lg max-w-[80%] text-black dark:text-white border border-gray-200 dark:border-gray-700 callout-shape">*/}
                  {/*  <ol className="list-decimal pl-5 space-y-1">*/}
                  {/*    <li className="text-xs md:text-sm font-medium">*/}
                  {/*      {item.callout}*/}
                  {/*    </li>*/}
                  {/*  </ol>*/}
                  {/*</figcaption>*/}
                </figure>
              </DemoShowcase.SliderItem>
            ))}
          </DemoShowcase.Slider>
          {/* 네비게이션 인디케이터 */}
          <DemoShowcase.Indicators
            role="tablist"
            aria-label="슬라이드 인디케이터"
          />
          {/* 좌우 네비게이션 버튼 */}
          {/*<DemoShowcase.NavigationButtons aria-label="슬라이드 네비게이션" />*/}
        </DemoShowcase>
      </Container>
    </>
  )
}
