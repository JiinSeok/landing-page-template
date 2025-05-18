'use client'

import { ContainerKit } from '@/components/ui/ContainerKit'
import koMessages from '@/lib/constants/locales/ko.json'

/**
 * 혜택 섹션 컴포넌트
 * 텍스트 설명과 시각적 지표를 포함합니다.
 */

export default function BenefitsSection() {
  // 혜택 목록 데이터
  const benefits = [
    {
      title: koMessages.HomePage.sections.benefits.productivity.title,
      description:
        koMessages.HomePage.sections.benefits.productivity.description,
    },
    {
      title: koMessages.HomePage.sections.benefits.costs.title,
      description: koMessages.HomePage.sections.benefits.costs.description,
    },
    {
      title: koMessages.HomePage.sections.benefits['time-to-market'].title,
      description:
        koMessages.HomePage.sections.benefits['time-to-market'].description,
    },
  ]

  return (
    <ContainerKit.Section
      aria-labelledby="benefits-heading"
      className="bg-secondary/20"
    >
      <ContainerKit.SectionHeader
        title={koMessages.HomePage.sections.benefits.title}
        description={koMessages.HomePage.sections.benefits.description}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* 혜택 목록 */}
        <div className="flex flex-col justify-center">
          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex">
                {/* 체크 아이콘 */}
                <div className="mr-4 mt-1 bg-primary/10 rounded-full p-1">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-primary"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                {/* 혜택 텍스트 */}
                <div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 지표 카드 */}
        <div className="flex justify-center items-center">
          <div className="relative w-full max-w-md h-80">
            {/* 배경 그라데이션 효과 */}
            <div className="absolute inset-0 bg-gradient-to-r from-chart-2 to-chart-4 rounded-lg opacity-20 blur-xl"></div>
            <div className="relative h-full flex items-center justify-center">
              <div className="bg-card p-6 rounded-lg shadow-lg w-full max-w-sm">
                {/* 지표 헤더 */}
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <span className="text-2xl">📈</span>
                  </div>
                  <div>
                    <h4 className="text-lg md:text-xl font-semibold">
                      {koMessages.HomePage.sections.benefits.metrics.title}
                    </h4>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {koMessages.HomePage.sections.benefits.metrics.subtitle}
                    </p>
                  </div>
                </div>

                {/* 지표 바 */}
                <div className="space-y-3">
                  {/* 정확도 지표 */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs md:text-sm">
                        {koMessages.HomePage.sections.benefits.metrics.accuracy}
                      </span>
                      <span className="text-xs md:text-sm font-medium">
                        98%
                      </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-chart-1 h-2 rounded-full"
                        style={{ width: '98%' }}
                      ></div>
                    </div>
                  </div>

                  {/* 응답 시간 지표 */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs md:text-sm">
                        {
                          koMessages.HomePage.sections.benefits.metrics[
                            'response-time'
                          ]
                        }
                      </span>
                      <span className="text-xs md:text-sm font-medium">
                        120ms
                      </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-chart-3 h-2 rounded-full"
                        style={{ width: '85%' }}
                      ></div>
                    </div>
                  </div>

                  {/* 가동 시간 지표 */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs md:text-sm">
                        {koMessages.HomePage.sections.benefits.metrics.uptime}
                      </span>
                      <span className="text-xs md:text-sm font-medium">
                        99.9%
                      </span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-chart-4 h-2 rounded-full"
                        style={{ width: '99.9%' }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContainerKit.Section>
  )
}
