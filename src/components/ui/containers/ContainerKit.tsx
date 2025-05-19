'use client'

import { ComponentProps, HeaderProps } from '@/lib/types/types'
import { cn } from '@/lib/utils/classnames'

/**
 * 콘텐츠 영역의 좌우 마진을 통일하기 위한 컴포넌트입니다.
 */

export function Container({ children, className, id }: ComponentProps) {
  return (
    <section
      id={id}
      className={cn('w-full mx-auto px-6 py-20 md:px-8 lg:px-12', className)}
    >
      {children}
    </section>
  )
}

export function Section({ children, className, id }: ComponentProps) {
  return (
    <section
      id={id}
      className={cn(
        'w-full max-w-7xl mx-auto px-6 py-20 md:px-8 lg:px-12',
        className,
      )}
    >
      {children}
    </section>
  )
}

function SectionHeader({ id, title, description }: HeaderProps) {
  return (
    <>
      <header className="text-center mb-16">
        <h2 id={id} className="text-3xl md:text-4xl font-bold mb-4">
          {title}
        </h2>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
          {description}
        </p>
      </header>
    </>
  )
}

Container.Section = Section
Container.SectionHeader = SectionHeader
