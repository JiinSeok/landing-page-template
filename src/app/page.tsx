'use client'

import BenefitsSection from '@/components/HomePage/BenefitsSection'
import CTASection from '@/components/HomePage/CTASection'
import DemoShowcaseSection from '@/components/HomePage/DemoShowcaseSection'
import FAQSection from '@/components/HomePage/FAQSection'
import FeaturesSection from '@/components/HomePage/FeaturesSection'
import HeroSection from '@/components/HomePage/HeroSection'
import ReleaseNotificationSection from '@/components/HomePage/ReleaseNotificationSection'
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import StepperDialog from '@/components/ui/Modal/StepperDialog'
import { useModal } from '@/lib/hooks/useModal'
import { JSX } from 'react'

export default function HomePage(): JSX.Element {
  // 모달 훅
  const {
    modalName,
    closeModal,
  }: {
    modalName: string | null
    closeModal: () => void
  } = useModal()

  return (
    <div className="w-full flex flex-col items-center">
      {/* 문의하기 다이얼로그 */}
      <StepperDialog
        isOpen={modalName === 'contactDialog'}
        onRequestCloseAction={closeModal}
        aria-labelledby="contact-dialog-title"
        role="dialog"
      />

      <div className={'w-full'}>
        <header role="banner">
          <Navigation />
        </header>

        {/* 메인 콘텐츠 영역 */}
        <main role="main">
          {/* 히어로 섹션 */}
          <HeroSection />

          <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12">
            {/* 데모 쇼케이스 섹션 */}
            <DemoShowcaseSection />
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

        <footer role="contentinfo">
          <Footer />
        </footer>
      </div>
    </div>
  )
}
