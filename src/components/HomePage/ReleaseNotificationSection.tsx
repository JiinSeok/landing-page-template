'use client'

import { Container } from '@/components/ui/containers/ContainerKit'
/**
 * 출시 알림 섹션 컴포넌트
 * 사용자가 이메일을 등록하여 출시 소식을 받을 수 있는 섹션입니다.
 */
import koMessages from '@/lib/constants/locales/ko.json'

export default function ReleaseNotificationSection() {
  const homePage = koMessages.HomePage

  return (
    <Container.Section
      id="release-notification"
      aria-labelledby="release-heading"
      className="w-full py-20 bg-gradient-to-b from-background to-secondary/20"
    >
      <Container.SectionHeader
        title={homePage.sections.release.title}
        description={homePage.sections.release.description}
      />
    </Container.Section>
  )
}
