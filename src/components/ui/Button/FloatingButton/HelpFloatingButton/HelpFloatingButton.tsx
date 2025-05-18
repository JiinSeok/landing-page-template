'use client'

import { HelpCircle, MessageCircle, Phone } from 'lucide-react'
import { JSX } from 'react'
/**
 * HelpFloatingButton 컴포넌트
 *
 * 화면 우측 하단에 고정된 도움말 플로팅 버튼을 제공합니다.
 * 전화 문의, 이메일 문의, 자주 묻는 질문 등의 도움말 옵션을 포함합니다.
 * 버튼 설정 배열을 사용하여 동적으로 버튼을 생성합니다.
 */
import FloatingButtonGroup, { ButtonConfig } from '../FloatingButtonGroup'

export default function HelpFloatingButton(): JSX.Element {
  // 버튼 설정 배열 정의
  const helpButtons: ButtonConfig[] = [
    {
      icon: <Phone size={18} aria-hidden="true" />,
      text: '전화 문의하기',
      onClick: () => window.open('tel:+82-10-1234-5678'),
      ariaLabel: '전화 문의하기',
    },
    {
      icon: <MessageCircle size={18} aria-hidden="true" />,
      text: '이메일 문의하기',
      onClick: () => window.open('mailto:contact@example.com'),
      ariaLabel: '이메일 문의하기',
    },
    {
      icon: <HelpCircle size={18} aria-hidden="true" />,
      text: '자주 묻는 질문',
      onClick: () => window.open('/faq'),
      ariaLabel: '자주 묻는 질문',
    },
  ]

  return (
    <FloatingButtonGroup
      mainIcon={<HelpCircle aria-hidden="true" />}
      buttons={helpButtons}
      title="도움이 필요하신가요?"
      mainAriaLabel="도움말 메뉴 열기"
    />
  )
}
