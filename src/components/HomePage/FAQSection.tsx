'use client'

/**
 * FAQ 섹션 컴포넌트
 * 자주 묻는 질문과 답변을 아코디언 형태로 보여주는 섹션입니다.
 */
import { Accordion, AccordionItem } from '@/components/ui/containers/Accordion'
import { Container } from '@/components/ui/containers/ContainerKit'
import koMessages from '@/lib/constants/locales/ko.json'

export default function FAQSection() {
  const homePage = koMessages.HomePage

  return (
    <Container.Section
      aria-labelledby="faq-heading"
      id="faq"
      className="bg-secondary/10"
    >
      <Container.SectionHeader
        id="faq-heading"
        title={homePage.sections.faq.title}
        description={homePage.sections.faq.description}
      />

      {/* FAQ 아코디언 */}
      <div className="bg-card rounded-lg p-6 shadow-sm">
        <Accordion>
          {/* 질문 1 */}
          <AccordionItem title={homePage.sections.faq.q1}>
            <p className="text-sm md:text-base">{homePage.sections.faq.a1}</p>
          </AccordionItem>

          {/* 질문 2 */}
          <AccordionItem title={homePage.sections.faq.q2}>
            <p className="text-sm md:text-base">{homePage.sections.faq.a2}</p>
          </AccordionItem>

          {/* 질문 3 */}
          <AccordionItem title={homePage.sections.faq.q3}>
            <p className="text-sm md:text-base">{homePage.sections.faq.a3}</p>
          </AccordionItem>

          {/* 질문 4 */}
          <AccordionItem title={homePage.sections.faq.q4}>
            <p className="text-sm md:text-base">{homePage.sections.faq.a4}</p>
          </AccordionItem>

          {/* 질문 5 */}
          <AccordionItem title={homePage.sections.faq.q5}>
            <p className="text-sm md:text-base">{homePage.sections.faq.a5}</p>
          </AccordionItem>
        </Accordion>
      </div>
    </Container.Section>
  )
}
