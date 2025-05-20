'use client'

import { Button } from '@/components/ui/Button/Button'
import Form from '@/components/ui/input/Form'
import koMessage from '@/lib/constants/locales/ko.json'
import { Link } from '@/navigation'
import { JSX, useState } from 'react'

export default function Navigation(): JSX.Element {
  const homePage = koMessage.HomePage
  const [email, setEmail] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleSubmit = (data: any) => {
    console.log('Subscribed with email:', data.email)
    // 여기에 이메일 구독 로직 추가
    setEmail('')
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
        {/* Desktop Navigation */}
        <div className="hidden md:flex md:flex-row md:justify-between md:items-center">
          {/* 로고 영역 */}
          <Link
            href="/"
            className="text-2xl md:text-3xl font-bold text-primary cursor-pointer items-center"
          >
            NEXCA
          </Link>

          {/* 메뉴 링크 영역 */}
          <div className="space-x-4 md:space-x-6 lg:space-x-10 items-center text-base md:text-lg lg:text-xl font-medium text-foreground hover:text-primary transition-colors">
            <Link href="#features-heading">{homePage.header.nav.features}</Link>
            <Link href="#benefits-heading">{homePage.header.nav.benefits}</Link>
            <Link href={'#faq-heading'}>자주 묻는 질문</Link>
            {/*<Link href={'#demo-heading'}>미리보기</Link>*/}
            {/*<Link href="/user">{homePage.header.nav.user}</Link>*/}
          </div>

          {/* CTA 버튼 영역 - 데스크탑 */}
          <div className="flex flex-row items-center">
            <Form
              formId="release-notification-form-desktop"
              onSubmit={handleSubmit}
              defaultValues={{ email }}
              className={'flex flex-row items-center justify-center'}
            >
              <Form.Field className={'mr-2 md:mr-4'}>
                <Form.Input
                  name="email"
                  type="email"
                  placeholder={
                    homePage.sections.release['email-placeholder'] ||
                    '이메일 주소를 입력하세요'
                  }
                  className="text-sm md:text-base lg:text-lg"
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
              className="text-sm md:text-base lg:text-lg bg-primary text-primary-foreground hover:bg-primary/90"
            >
              예약하기
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex flex-row justify-between items-center">
          {/* 로고 영역 */}
          <Link
            href="/"
            className="text-2xl font-bold text-primary cursor-pointer items-center"
          >
            NEXCA
          </Link>

          {/* 모바일 메뉴 버튼 */}
          <button 
            onClick={toggleMenu}
            className="p-2 focus:outline-none"
            aria-label="메뉴 열기/닫기"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6 text-primary" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* 모바일 메뉴 드롭다운 */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-card rounded-lg shadow-md">
            <div className="flex flex-col space-y-4 px-4">
              <Link 
                href="#features-heading" 
                className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {homePage.header.nav.features}
              </Link>
              <Link 
                href="#benefits-heading" 
                className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                {homePage.header.nav.benefits}
              </Link>
              <Link 
                href={'#faq-heading'} 
                className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                자주 묻는 질문
              </Link>
            </div>

            {/* CTA 버튼 영역 - 모바일 */}
            <div className="mt-6 px-4">
              <Form
                formId="release-notification-form-mobile"
                onSubmit={handleSubmit}
                defaultValues={{ email }}
                className={'flex flex-col space-y-4'}
              >
                <Form.Field>
                  <Form.Input
                    name="email"
                    type="email"
                    placeholder={
                      homePage.sections.release['email-placeholder'] ||
                      '이메일 주소를 입력하세요'
                    }
                    className="text-base w-full"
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
                  size="lg"
                  className="text-base w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  예약하기
                </Button>
              </Form>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
