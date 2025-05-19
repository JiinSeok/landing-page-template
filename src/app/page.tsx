'use client'

import BenefitsSection from '@/components/HomePage/BenefitsSection'
import CTASection from '@/components/HomePage/CTASection'
import DemoShowcaseSection from '@/components/HomePage/DemoShowcaseSection'
import FAQSection from '@/components/HomePage/FAQSection'
import FeaturesSection from '@/components/HomePage/FeaturesSection'
import HeroSection from '@/components/HomePage/HeroSection'
import ReleaseNotificationSection from '@/components/HomePage/ReleaseNotificationSection'
import { JSX } from 'react'

export default function HomePage(): JSX.Element {
  return (
    <div className="w-full flex flex-col items-center">
      {/* 메인 콘텐츠 영역 */}
      <main role="main" className={'mx-auto px-6 md:px-8 lg:px-12'}>
        {/* 히어로 섹션 */}
        <HeroSection />
        {/* 데모 쇼케이스 섹션 */}
        <DemoShowcaseSection />

        <div className="max-w-7xl mx-auto">
          {/* 기능 섹션 */}
          <FeaturesSection />
          {/* 혜택 섹션 */}
          <BenefitsSection />
          {/* CTA 섹션 */}
          <CTASection />
          {/* FAQ 섹션 */}
          <FAQSection />
          {/* 출시 알림 섹션 */}
          <ReleaseNotificationSection />
        </div>
      </main>
    </div>
  )
}
