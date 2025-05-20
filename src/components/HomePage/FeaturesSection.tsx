'use client'

import { Container } from '@/components/ui/containers/ContainerKit'
/**
 * 기능 섹션 컴포넌트
 *
 * 웹사이트의 주요 기능을 그리드 형태로 보여주는 섹션입니다.
 * 각 기능은 아이콘, 제목, 설명을 포함합니다.
 */
import koMessages from '@/lib/constants/locales/ko.json'

// 기능 목록 데이터
const features = [
  {
    title: koMessages.HomePage.sections.features['model-management'].title,
    description:
      koMessages.HomePage.sections.features['model-management'].description,
    icon: '🤖',
  },
  {
    title: koMessages.HomePage.sections.features.analytics.title,
    description: koMessages.HomePage.sections.features.analytics.description,
    icon: '📊',
  },
  {
    title: koMessages.HomePage.sections.features.infrastructure.title,
    description:
      koMessages.HomePage.sections.features.infrastructure.description,
    icon: '☁️',
  },
  {
    title: koMessages.HomePage.sections.features.collaboration.title,
    description:
      koMessages.HomePage.sections.features.collaboration.description,
    icon: '👥',
  },
  {
    title: koMessages.HomePage.sections.features.api.title,
    description: koMessages.HomePage.sections.features.api.description,
    icon: '🔌',
  },
  {
    title: koMessages.HomePage.sections.features.security.title,
    description: koMessages.HomePage.sections.features.security.description,
    icon: '🔒',
  },
]

export default function FeaturesSection() {
  return (
    <>
      <Container.Section aria-labelledby="features-heading">
        <Container.SectionHeader
          id="features-heading"
          title={koMessages.HomePage.sections.features.title}
          description={koMessages.HomePage.sections.features.description}
        />
        {/* 기능 그리드 */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-10 list-none p-0">
          {features.map((feature, index) => (
            <li
              key={index}
              className="bg-card p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <figure className="m-0">
                <div className="text-5xl mb-6" aria-hidden="true">
                  {feature.icon}
                </div>
                <figcaption>
                  <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container.Section>
    </>
  )
}
