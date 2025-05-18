'use client'

import { FooterSection } from '@/components/layout/FooterSection'
import koMessages from '@/lib/constants/locales/ko.json'
/**
 * 웹사이트의 하단 푸터 영역을 구현합니다.
 * 회사 정보, 제품 링크, 회사 링크, 법적 링크, 소셜 미디어 링크 등을 포함합니다.
 */
import { Link } from '@/navigation'

export default function Footer() {
  // 다국어 지원을 위한 JSON 직접 접근
  const homePage = koMessages.HomePage

  // 현재 연도 계산
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full py-12 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        {/* 푸터 메인 영역 - 그리드 레이아웃 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* 법적 링크 */}
          <FooterSection
            title={homePage.footer.legal}
            links={[
              { href: '#', label: homePage.footer.privacy },
              { href: '#', label: homePage.footer.terms },
              { href: '#', label: homePage.footer.cookies },
            ]}
          />

          {/* 제품 링크 */}
          <FooterSection
            title={homePage.footer.product}
            links={[
              { href: '#features-heading', label: homePage.footer.features },
              { href: '#', label: homePage.footer.pricing },
              { href: '#', label: homePage.footer.documentation },
              { href: '#', label: homePage.footer.api },
            ]}
          />

          {/* 회사 링크 */}
          <FooterSection
            title={homePage.footer.company}
            links={[
              { href: '#', label: homePage.footer.about },
              { href: '#', label: homePage.footer.blog },
              { href: '#', label: homePage.footer.careers },
              { href: '#', label: homePage.footer.contact },
            ]}
          />
        </div>

        {/* 회사 정보 */}
        <section className={'flex-col flex justify-center'}>
          <p className="text-lg font-semibold mb-4">NEXCA</p>
          <p className="text-muted-foreground">{homePage.footer.description}</p>
        </section>

        {/* 푸터 하단 영역 - 저작권 및 소셜 미디어 */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
          {/* 저작권 정보 */}
          <p className="text-muted-foreground text-sm">
            {homePage.footer.copyright}
          </p>

          {/* 소셜 미디어 링크 */}
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* 트위터 */}
            <Link
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">{homePage.footer.social.twitter}</span>
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
              </svg>
            </Link>

            {/* 깃허브 */}
            <Link
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">{homePage.footer.social.github}</span>
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* 링크드인 */}
            <Link
              href="#"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <span className="sr-only">{homePage.footer.social.linkedin}</span>
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
