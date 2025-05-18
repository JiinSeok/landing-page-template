'use client'

/**
 * CTA 섹션 컴포넌트
 *
 * 사용자 행동을 유도하는 Call-to-Action 섹션입니다.
 * 제목, 설명, 그리고 행동 버튼을 포함합니다.
 */
import { Button } from '@/components/ui/Button/Button'
import { ContainerKit } from '@/components/ui/ContainerKit'
import koMessages from '@/lib/constants/locales/ko.json'
import { useModal } from '@/lib/hooks/useModal'
import { JSX } from 'react'

export default function CTASection(): JSX.Element {
  // 모달 관련 기능을 사용하기 위한 훅
  const {
    openModal,
  }: {
    openModal: (
      modalName: string,
      modalProps?: Record<
        string,
        string | number | boolean | object | null | undefined
      >,
    ) => void
  } = useModal()

  return (
    <ContainerKit.Section aria-labelledby="cta-heading">
      {/*<div className="max-w-7xl mx-auto px-4 text-center">*/}
      {/* 섹션 헤더 */}

      <ContainerKit.SectionHeader
        title={koMessages.HomePage.sections.cta.title}
        description={koMessages.HomePage.sections.cta.description}
      />

      {/* CTA 버튼 */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        {/* 주요 CTA 버튼 */}
        <Button
          size="lg"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {koMessages.HomePage.sections.cta.trial}
        </Button>

        {/* 보조 CTA 버튼 - 모달 열기 */}
        <Button
          size="lg"
          variant="outline"
          className="border-primary text-primary hover:bg-primary/10"
          onClick={() => openModal('contactDialog')}
        >
          {koMessages.HomePage.sections.cta.contact}
        </Button>
      </div>
      {/*</div>*/}
    </ContainerKit.Section>
  )
}
