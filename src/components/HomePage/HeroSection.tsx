'use client'

/**
 * 히어로 섹션 컴포넌트
 *
 * 웹사이트의 메인 히어로 섹션을 구현합니다.
 * 주요 제목, 설명, CTA 버튼, 그리고 시각적 요소를 포함합니다.
 */
import { Button } from '@/components/ui/Button/Button'
import AppDownloadButton from '@/components/ui/Button/specialized/AppDownloadButton'
import koMessages from '@/lib/constants/locales/ko.json'
import { Link } from '@/navigation'

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full py-24 bg-gradient-to-b from-background to-secondary/20"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 flex flex-col md:flex-row items-center">
        {/* 텍스트 영역 */}
        <div className="md:w-1/2 mb-12 md:mb-0">
          <h1
            id="hero-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 flex flex-col gap-2"
          >
            <span className={'text-primary'}>
              {/*{koMessages.HomePage.sections.hero.title}*/}
            </span>
            <span className="text-primary">
              {koMessages.HomePage.sections.hero['title-highlight1']}
            </span>
            <span className="text-primary">
              {koMessages.HomePage.sections.hero['title-highlight2']}
            </span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-muted-foreground leading-relaxed">
            {koMessages.HomePage.sections.hero.description}
          </p>
          <nav
            className="flex flex-col sm:flex-row gap-5"
            aria-label="주요 액션"
          >
            {/* 앱 다운로드 - 브라우저에 따라 앱스토어 또는 구글 플레이 스토어로 연결 */}
            <AppDownloadButton
              label={koMessages.HomePage.sections.hero['cta-download']}
              size="lg"
              variant="secondary"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 flex items-center gap-3 text-lg px-6 py-4 rounded-md"
            />
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              aria-label={koMessages.HomePage.sections.hero['cta-demo']}
            >
              문의하기
            </Button>

            {/* 데모 보기 */}
            <Link href={'#demo-heading'}>
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 text-lg px-6 py-4 rounded-md"
                aria-label={koMessages.HomePage.sections.hero['cta-demo']}
              >
                미리보기
              </Button>
            </Link>
          </nav>
        </div>

        {/* 시각적 요소 영역 */}
        <aside
          className="md:w-1/2 flex justify-center"
          aria-labelledby="ai-assistant-title"
        >
          <div className="relative w-full max-w-md h-96 md:h-[28rem]">
            {/* 배경 그라데이션 효과 */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-chart-1 to-chart-3 rounded-xl opacity-20 blur-xl"
              aria-hidden="true"
            ></div>
            <div className="relative h-full flex items-center justify-center">
              {/* AI 어시스턴트 카드 */}
              <div className="bg-card p-8 rounded-xl shadow-lg w-full max-w-sm">
                <header className="flex justify-between items-center mb-6">
                  <h6
                    id="ai-assistant-title"
                    className="text-xl md:text-2xl font-semibold"
                  >
                    {koMessages.HomePage.sections.hero['ai-assistant']}
                  </h6>
                  <span
                    className="h-4 w-4 rounded-full bg-chart-1"
                    aria-hidden="true"
                  ></span>
                </header>
                <div className="space-y-5">
                  {/* 질문 메시지 */}
                  <blockquote
                    className="bg-secondary p-4 rounded-lg text-sm md:text-base"
                    role="log"
                    aria-label="사용자 질문"
                  >
                    {koMessages.HomePage.sections.hero['ai-question']}
                  </blockquote>
                  {/* 답변 메시지 */}
                  <blockquote
                    className="bg-primary/10 p-4 rounded-lg text-sm md:text-base"
                    role="log"
                    aria-label="AI 답변"
                  >
                    {koMessages.HomePage.sections.hero['ai-answer']}
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
