'use client'

/**
 * 일반 사용자 소개 페이지 컴포넌트
 * 광고를 보고 리워드를 얻는 앱의 일반 사용자를 위한 소개 페이지입니다.
 * 각 섹션을 별도의 컴포넌트로 분리하여 코드의 가독성과 유지보수성을 높였습니다.
 */
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import { Container } from '@/components/ui/containers/ContainerKit'
import { JSX } from 'react'
import HelpFloatingButton from '../../components/ui/Button/floating/HelpFloatingButton'
import AppDownloadButton from '@/components/ui/Button/specialized/AppDownloadButton'

export default function UserPage(): JSX.Element {
  return (
    <div className="flex flex-col items-center">
      {/* 네비게이션 - 헤더 영역이므로 ContainerKit 적용하지 않음 */}
      <header role="banner">
        <Navigation />
      </header>

      {/* 메인 콘텐츠 영역 */}
      <main className="w-full" role="main">
        {/* 히어로 섹션 */}
        <section aria-labelledby="user-hero-heading">
          <Container.Section>
            <div className="text-center py-24">
              <h1 id="user-hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                광고를 보고 리워드를 받아보세요
              </h1>
              <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
                NEXCA 앱을 통해 간단한 광고 시청만으로 다양한 리워드를 획득할 수
                있습니다. 여러분의 소중한 시간에 가치를 더해드립니다.
              </p>
              <AppDownloadButton
                label="앱 다운로드하기"
                variant="default"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-6 py-4 rounded-md"
              />
            </div>
          </Container.Section>
        </section>

        <article className="max-w-7xl mx-auto">
          {/* 앱 소개 섹션 */}
          <section aria-labelledby="app-intro-heading">
            <Container.Section>
              <div className="py-20">
                <h2
                  id="app-intro-heading"
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center"
                >
                  NEXCA 앱 소개
                </h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-semibold mb-6">
                      쉽고 간편한 리워드 적립
                    </h3>
                    <p className="text-lg mb-6 leading-relaxed">
                      NEXCA 앱은 사용자 친화적인 인터페이스로 누구나 쉽게 사용할
                      수 있습니다. 광고를 시청하고 리워드를 적립하는 과정이 매우
                      간단합니다.
                    </p>
                    <p className="text-lg leading-relaxed">
                      다양한 광고 콘텐츠를 통해 여러분의 관심사에 맞는 정보도
                      얻을 수 있어요.
                    </p>
                  </div>
                  <div className="bg-gray-200 h-80 rounded-xl flex items-center justify-center">
                    <p className="text-gray-500 text-lg">앱 스크린샷 이미지</p>
                  </div>
                </div>
              </div>
            </Container.Section>
          </section>

          {/* 리워드 섹션 */}
          <section aria-labelledby="rewards-heading">
            <Container.Section>
              <div className="py-20 bg-gray-50 rounded-xl">
                <h2
                  id="rewards-heading"
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center"
                >
                  다양한 리워드
                </h2>
                <div className="grid md:grid-cols-3 gap-8 px-6">
                  <div className="bg-white p-8 rounded-xl shadow-sm">
                    <h3 className="text-xl md:text-2xl font-semibold mb-4">포인트 적립</h3>
                    <p className="text-lg leading-relaxed">
                      광고 시청 시 자동으로 포인트가 적립됩니다. 적립된 포인트는
                      현금처럼 사용 가능합니다.
                    </p>
                  </div>
                  <div className="bg-white p-8 rounded-xl shadow-sm">
                    <h3 className="text-xl md:text-2xl font-semibold mb-4">할인 쿠폰</h3>
                    <p className="text-lg leading-relaxed">
                      다양한 브랜드의 할인 쿠폰을 획득하여 쇼핑 시 사용할 수
                      있습니다.
                    </p>
                  </div>
                  <div className="bg-white p-8 rounded-xl shadow-sm">
                    <h3 className="text-xl md:text-2xl font-semibold mb-4">경품 응모</h3>
                    <p className="text-lg leading-relaxed">
                      적립한 포인트로 다양한 경품 이벤트에 참여할 수 있는 기회를
                      제공합니다.
                    </p>
                  </div>
                </div>
              </div>
            </Container.Section>
          </section>

          {/* 사용 방법 섹션 */}
          <section aria-labelledby="how-to-use-heading">
            <Container.Section>
              <div className="py-20">
                <h2
                  id="how-to-use-heading"
                  className="text-3xl md:text-4xl lg:text-5xl font-bold mb-12 text-center"
                >
                  이용 방법
                </h2>
                <div className="flex flex-col space-y-12 max-w-4xl mx-auto">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold mb-4">
                        앱 다운로드 및 회원가입
                      </h3>
                      <p className="text-lg leading-relaxed">
                        앱 스토어 또는 구글 플레이에서 NEXCA 앱을 다운로드하고
                        간단한 회원가입을 완료하세요.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold mb-4">광고 시청</h3>
                      <p className="text-lg leading-relaxed">
                        앱에서 제공하는 다양한 광고 콘텐츠를 시청하세요. 시청
                        시간에 따라 리워드가 달라집니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold mb-4">
                        리워드 획득 및 사용
                      </h3>
                      <p className="text-lg leading-relaxed">
                        적립된 리워드를 확인하고 원하는 방식으로 사용하세요.
                        현금 전환, 쿠폰 구매, 경품 응모 등 다양한 옵션이
                        있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Container.Section>
          </section>

          {/* CTA 섹션 */}
          <section aria-labelledby="user-cta-heading">
            <Container.Section>
              <div className="py-20 bg-primary/10 rounded-xl text-center">
                <h2 id="user-cta-heading" className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  지금 바로 시작하세요
                </h2>
                <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
                  NEXCA 앱을 다운로드하고 광고 시청으로 리워드를 받아보세요.
                  여러분의 일상에 가치를 더하는 새로운 경험이 시작됩니다.
                </p>
                <AppDownloadButton
                  label="앱 다운로드하기"
                  variant="default"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-6 py-4 rounded-md"
                />
              </div>
            </Container.Section>
          </section>
        </article>
      </main>

      {/* 푸터 - 푸터 영역이므로 ContainerKit 적용하지 않음 */}
      <footer role="contentinfo">
        <Footer />
      </footer>

      {/* 도움말 플로팅 버튼 */}
      <nav aria-label="빠른 문의" className="fixed">
        <HelpFloatingButton />
      </nav>
    </div>
  )
}
