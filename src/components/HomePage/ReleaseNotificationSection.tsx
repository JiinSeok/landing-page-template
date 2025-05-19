'use client'

import { Button } from '@/components/ui/Button/Button'
import { Container } from '@/components/ui/containers/ContainerKit'
/**
 * 출시 알림 섹션 컴포넌트
 * 사용자가 이메일을 등록하여 출시 소식을 받을 수 있는 섹션입니다.
 */
import Form from '@/components/ui/input/Form'
import koMessages from '@/lib/constants/locales/ko.json'
import { useState } from 'react'

export default function ReleaseNotificationSection() {
  const homePage = koMessages.HomePage
  const [email, setEmail] = useState('')

  // 폼 제출 핸들러
  const handleSubmit = (data: any) => {
    console.log('Subscribed with email:', data.email)
    // 여기에 이메일 구독 로직 추가
    setEmail('')
  }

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

      {/* 이메일 구독 폼 */}
      <Form
        formId="release-notification-form"
        onSubmit={handleSubmit}
        defaultValues={{ email }}
        className="max-w-md mx-auto"
      >
        <div className="flex flex-col mobile:flex-row gap-4">
          <Form.Field className="flex-grow m-0">
            <Form.Input
              name="email"
              type="email"
              placeholder={
                homePage.sections.release['email-placeholder'] ||
                '이메일 주소를 입력하세요'
              }
              className="flex-grow"
              required={true}
              hookFormPattern={{
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: '유효한 이메일 주소를 입력해주세요',
              }}
              minLength={5}
              maxLength={100}
            />
          </Form.Field>
          <Button
            type="submit"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {homePage.sections.release.subscribe || '구독하기'}
          </Button>
        </div>
      </Form>
    </Container.Section>
  )
}
