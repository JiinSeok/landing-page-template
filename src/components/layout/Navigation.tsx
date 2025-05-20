'use client'

import { Button } from '@/components/ui/Button/Button'
import Form from '@/components/ui/input/Form'
import koMessage from '@/lib/constants/locales/ko.json'
import { Link } from '@/navigation'
import { JSX, useState } from 'react'

export default function Navigation(): JSX.Element {
  const homePage = koMessage.HomePage
  const [email, setEmail] = useState('')
  const handleSubmit = (data: any) => {
    console.log('Subscribed with email:', data.email)
    // 여기에 이메일 구독 로직 추가
    setEmail('')
  }

  return (
    <>
      <nav className="max-w-7xl mx-auto px-8 py-8 flex flex-row justify-between items-center">
        {/* 로고 영역 */}
        <Link
          href="/"
          className="text-3xl font-bold text-primary cursor-pointer items-center"
        >
          NEXCA
        </Link>

        {/* 메뉴 링크 영역 */}
        <div className="space-x-10 items-center mx-auto text-xl font-medium text-foreground hover:text-primary transition-colors">
          <Link href="#features-heading">{homePage.header.nav.features}</Link>
          <Link href="#benefits-heading">{homePage.header.nav.benefits}</Link>
          <Link href={'#faq-heading'}>자주 묻는 질문</Link>
          {/*<Link href={'#demo-heading'}>미리보기</Link>*/}
          {/*<Link href="/user">{homePage.header.nav.user}</Link>*/}
        </div>

        {/* CTA 버튼 영역 */}
        {/*<div>*/}
        {/* 이메일 구독 폼 */}
        <Form
          formId="release-notification-form"
          onSubmit={handleSubmit}
          defaultValues={{ email }}
          className={'flex flex-row items-center justify-center'}
        >
          <Form.Field className={'mr-4'}>
            <Form.Input
              name="email"
              type="email"
              placeholder={
                homePage.sections.release['email-placeholder'] ||
                '이메일 주소를 입력하세요'
              }
              className="text-lg"
              required={true}
              hookFormPattern={{
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: '유효한 이메일 주소를 입력해주세요',
              }}
              minLength={5}
              maxLength={100}
            />
          </Form.Field>
        </Form>
        <Button
          type="submit"
          size="lg"
          className="text-lg bg-primary text-primary-foreground hover:bg-primary/90"
        >
          예약하기
        </Button>
        {/*<Button*/}
        {/*  variant="outline"*/}
        {/*  className="border-primary text-primary hover:bg-primary/10 text-lg"*/}
        {/*  aria-label={koMessages.HomePage.sections.hero['cta-demo']}*/}
        {/*>*/}
        {/*  시작하기*/}
        {/*</Button>*/}
        {/*</div>*/}
      </nav>
    </>
  )
}
