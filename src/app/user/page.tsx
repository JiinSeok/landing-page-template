'use client'

/**
 * 일반 사용자 소개 페이지 컴포넌트
 * 광고를 보고 리워드를 얻는 앱의 일반 사용자를 위한 소개 페이지입니다.
 * 각 섹션을 별도의 컴포넌트로 분리하여 코드의 가독성과 유지보수성을 높였습니다.
 */
import Footer from '@/components/layout/Footer'
import Navigation from '@/components/layout/Navigation'
import HelpFloatingButton from '@/components/ui/Button/FloatingButton/HelpFloatingButton'
import { ContainerKit } from '@/components/ui/ContainerKit'
import StepperDialog from '@/components/ui/Modal/StepperDialog'
import { useModal } from '@/lib/hooks/useModal'
import { JSX } from 'react'

export default function UserPage(): JSX.Element {
  // 모달 관련 기능을 사용하기 위한 훅
  const {
    modalName,
    closeModal,
  }: {
    modalName: string | null
    closeModal: () => void
  } = useModal()

  return (
    <div className="flex flex-col items-center">
      {/* 문의하기 다이얼로그 */}
      <StepperDialog
        isOpen={modalName === 'contactDialog'}
        onRequestCloseAction={closeModal}
        aria-labelledby="contact-dialog-title"
        role="dialog"
      />

      {/* 네비게이션 - 헤더 영역이므로 ContainerKit 적용하지 않음 */}
      <header role="banner">
        <Navigation />
      </header>

      {/* 메인 콘텐츠 영역 */}
      <main className="w-full" role="main">
        {/* 히어로 섹션 */}
        <section aria-labelledby="user-hero-heading">
          <ContainerKit.Section>
            <div className="text-center py-16">
              <h1 id="user-hero-heading" className="text-4xl font-bold mb-6">
                광고를 보고 리워드를 받아보세요
              </h1>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                NEXCA 앱을 통해 간단한 광고 시청만으로 다양한 리워드를 획득할 수
                있습니다. 여러분의 소중한 시간에 가치를 더해드립니다.
              </p>
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium">
                앱 다운로드하기
              </button>
            </div>
          </ContainerKit.Section>
        </section>

        <article className="max-w-7xl mx-auto">
          {/* 앱 소개 섹션 */}
          <section aria-labelledby="app-intro-heading">
            <ContainerKit.Section>
              <div className="py-12">
                <h2
                  id="app-intro-heading"
                  className="text-3xl font-bold mb-8 text-center"
                >
                  NEXCA 앱 소개
                </h2>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-semibold mb-4">
                      쉽고 간편한 리워드 적립
                    </h3>
                    <p className="mb-4">
                      NEXCA 앱은 사용자 친화적인 인터페이스로 누구나 쉽게 사용할
                      수 있습니다. 광고를 시청하고 리워드를 적립하는 과정이 매우
                      간단합니다.
                    </p>
                    <p>
                      다양한 광고 콘텐츠를 통해 여러분의 관심사에 맞는 정보도
                      얻을 수 있어요.
                    </p>
                  </div>
                  <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                    <p className="text-gray-500">앱 스크린샷 이미지</p>
                  </div>
                </div>
              </div>
            </ContainerKit.Section>
          </section>

          {/* 리워드 섹션 */}
          <section aria-labelledby="rewards-heading">
            <ContainerKit.Section>
              <div className="py-12 bg-gray-50 rounded-lg">
                <h2
                  id="rewards-heading"
                  className="text-3xl font-bold mb-8 text-center"
                >
                  다양한 리워드
                </h2>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-3">포인트 적립</h3>
                    <p>
                      광고 시청 시 자동으로 포인트가 적립됩니다. 적립된 포인트는
                      현금처럼 사용 가능합니다.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-3">할인 쿠폰</h3>
                    <p>
                      다양한 브랜드의 할인 쿠폰을 획득하여 쇼핑 시 사용할 수
                      있습니다.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-semibold mb-3">경품 응모</h3>
                    <p>
                      적립한 포인트로 다양한 경품 이벤트에 참여할 수 있는 기회를
                      제공합니다.
                    </p>
                  </div>
                </div>
              </div>
            </ContainerKit.Section>
          </section>

          {/* 사용 방법 섹션 */}
          <section aria-labelledby="how-to-use-heading">
            <ContainerKit.Section>
              <div className="py-12">
                <h2
                  id="how-to-use-heading"
                  className="text-3xl font-bold mb-8 text-center"
                >
                  이용 방법
                </h2>
                <div className="flex flex-col space-y-8">
                  <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                      1
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        앱 다운로드 및 회원가입
                      </h3>
                      <p>
                        앱 스토어 또는 구글 플레이에서 NEXCA 앱을 다운로드하고
                        간단한 회원가입을 완료하세요.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                      2
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">광고 시청</h3>
                      <p>
                        앱에서 제공하는 다양한 광고 콘텐츠를 시청하세요. 시청
                        시간에 따라 리워드가 달라집니다.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl">
                      3
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">
                        리워드 획득 및 사용
                      </h3>
                      <p>
                        적립된 리워드를 확인하고 원하는 방식으로 사용하세요.
                        현금 전환, 쿠폰 구매, 경품 응모 등 다양한 옵션이
                        있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ContainerKit.Section>
          </section>

          {/* CTA 섹션 */}
          <section aria-labelledby="user-cta-heading">
            <ContainerKit.Section>
              <div className="py-12 bg-primary/10 rounded-lg text-center">
                <h2 id="user-cta-heading" className="text-3xl font-bold mb-4">
                  지금 바로 시작하세요
                </h2>
                <p className="text-xl mb-8 max-w-2xl mx-auto">
                  NEXCA 앱을 다운로드하고 광고 시청으로 리워드를 받아보세요.
                  여러분의 일상에 가치를 더하는 새로운 경험이 시작됩니다.
                </p>
                <button className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium">
                  앱 다운로드하기
                </button>
              </div>
            </ContainerKit.Section>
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
