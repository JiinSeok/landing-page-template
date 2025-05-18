'use client'

/**
 * 네비게이션 컴포넌트
 *
 * 웹사이트의 상단 네비게이션 바를 구현합니다.
 * 로고, 메뉴 링크, 그리고 CTA 버튼을 포함합니다.
 */
import { Button } from '@/components/ui/Button/Button'
import koMessages from '@/lib/constants/locales/ko.json'
import { useModal } from '@/lib/hooks/useModal'
import { Link } from '@/navigation'
import { JSX } from 'react'

export default function Navigation(): JSX.Element {
  // 다국어 지원을 위한 JSON 직접 접근
  const homePage = koMessages.HomePage

  // 모달 훅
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
    <nav className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
      {/* 로고 영역 */}
      <div className="flex items-center">
        <span className="text-2xl font-bold text-primary">NEXCA</span>
      </div>

      {/* 메뉴 링크 영역 - 모바일에서는 숨김 */}
      <div className="hidden md:flex space-x-8">
        <Link
          href="#features-heading"
          className="text-foreground hover:text-primary transition-colors"
        >
          {homePage.header.nav.features}
        </Link>
        <Link
          href="#benefits-heading"
          className="text-foreground hover:text-primary transition-colors"
        >
          {homePage.header.nav.benefits}
        </Link>
        <Link
          href="/user"
          className="text-foreground hover:text-primary transition-colors"
        >
          {homePage.header.nav.user}
        </Link>
      </div>

      {/* CTA 버튼 영역 */}
      <div className="flex items-center space-x-4">
        <Button
          onClick={() => openModal('contactDialog')}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {homePage.header.nav.contact}
        </Button>
      </div>
    </nav>
  )
}
