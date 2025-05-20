'use client'

import { cn } from '@/lib/utils/classnames'
import { Link } from '@/navigation'
import { ReactNode } from 'react'

interface FooterLink {
  href: string
  label: string | ReactNode
}

interface FooterSectionProps {
  title: string | ReactNode
  links?: FooterLink[]
  children?: ReactNode
  className?: string
}

/**
 * 푸터 섹션 컴포넌트
 *
 * 푸터 내에서 반복되는 섹션 구조를 위한 재사용 가능한 컴포넌트입니다.
 * 제목과 링크 목록을 표시합니다.
 */
export function FooterSection({
  title,
  links,
  children,
  className,
}: FooterSectionProps) {
  return (
    <div className={cn('', className)}>
      <h6 className="text-xl font-semibold mb-6">{title}</h6>
      {links && links.length > 0 && (
        <ul className="space-y-4">
          {links.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className="text-base text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  )
}
