'use client'

/**
 * CTA 섹션 컴포넌트
 *
 * 사용자 행동을 유도하는 Call-to-Action 섹션입니다.
 * 제목, 설명, 그리고 행동 버튼을 포함합니다.
 */
import { Button } from '@/components/ui/Button/Button'
import AppDownloadButton from '@/components/ui/Button/specialized/AppDownloadButton'
import { Container } from '@/components/ui/containers/ContainerKit'
import ContactDialog from '@/components/ui/containers/Modal/ContactDialog'
import koMessages from '@/lib/constants/locales/ko.json'
import { useModal } from '@/lib/hooks/useModal'
import { Link } from '@/navigation'
import React, { JSX, useState } from 'react'

export default function CTASection(): JSX.Element {
  const { openModal, closeModal, modalName } = useModal()
  // 폼 데이터 상태 관리
  const [formData, setFormData] = useState<Record<string, any>>({})
  const handleSubmit = (): void => {
    // 여기서 백엔드로 데이터를 전송합니다
    console.log('최종 폼 데이터:', formData)
    closeModal()
  }

  return (
    <Container.Section aria-labelledby="cta-heading">
      {/* 섹션 헤더 */}
      <Container.SectionHeader
        title={koMessages.HomePage.sections.cta.title}
        description={koMessages.HomePage.sections.cta.description}
      />

      {/* CTA 버튼 */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <AppDownloadButton
          label={koMessages.HomePage.sections.hero['cta-download']}
          size="lg"
          variant="secondary"
          className="bg-secondary text-secondary-foreground hover:bg-secondary/90 flex items-center gap-3 text-lg px-6 py-4 rounded-md"
        />
        <Button
          size="lg"
          variant="outline"
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => openModal('contactDialog')}
        >
          문의하기
        </Button>
        <Link href={'#demo-heading'}>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 text-lg px-6 py-4 rounded-md"
            aria-label={koMessages.HomePage.sections.hero['cta-demo']}
          >
            미리보기
          </Button>
        </Link>
      </div>
      <ContactDialog
        isOpen={modalName === 'contactDialog'}
        onRequestClose={closeModal}
      />
    </Container.Section>
  )
}
