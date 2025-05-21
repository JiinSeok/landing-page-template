'use client'

/**
 * 사용자 행동을 유도하는 Call-to-Action 섹션입니다.
 * 제목, 설명, 그리고 행동 버튼을 포함합니다.
 */
import { Button } from '@/components/ui/Button/Button'
import AppDownloadButton from '@/components/ui/Button/specialized/AppDownloadButton'
import { Container } from '@/components/ui/containers/ContainerKit'
import ContactDialog from '@/components/ui/containers/Modal/ContactDialog'
import koMessages from '@/lib/constants/locales/ko.json'
import { CTA_TEXT } from '@/lib/constants/homepage'
import { useModal } from '@/lib/hooks/useModal'
import { Link } from '@/navigation'
import React, { JSX } from 'react'

export default function CTASection(): JSX.Element {
  const { openModal, closeModal, modalName } = useModal()

  return (
    <Container.Section aria-labelledby="cta-heading">
      {/* 섹션 헤더 */}
      <Container.SectionHeader
        title={koMessages.HomePage.sections.cta.title}
        description={koMessages.HomePage.sections.cta.description}
      />

      {/* CTA 버튼 */}
      <div className="flex sm:flex-row justify-center gap-4">
        <AppDownloadButton
          label={koMessages.HomePage.sections.hero['cta-download']}
          size="lg"
          variant="secondary"
          className="bg-secondary text-secondary-foreground hover:bg-secondary/90 flex items-center gap-3 text-lg px-6 py-4 rounded-md"
        />
        <Button
          size="lg"
          variant="outline"
          className="bg-primary text-primary-foreground hover:bg-primary/10"
          onClick={() => openModal('contactDialog')}
        >
          {CTA_TEXT.CONTACT}
        </Button>
        <Link href={'#demo-heading'}>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10 text-lg px-6 py-4 rounded-md"
            aria-label={koMessages.HomePage.sections.hero['cta-demo']}
          >
            {CTA_TEXT.PREVIEW}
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
