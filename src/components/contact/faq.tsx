import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { SectionHeading } from '@/components/shared/section-heading'

const faqs = [
  {
    question: 'What types of fuel do you offer?',
    answer:
      'We offer a variety of high-quality fuels for both commercial and individual needs, including petrol (gasoline) for cars, motorcycles, and other petrol-powered vehicles, and diesel fuel for trucks, buses, generators, and heavy machinery.',
  },
  {
    question: 'How can I buy fuel in bulk for my business or fleet?',
    answer:
      'We offer bulk fuel supply for businesses, construction companies, and fleet operators. Contact our sales team to discuss your needs and receive a tailored solution.',
  },
  {
    question: 'Are your fuels environmentally friendly?',
    answer:
      'We strive to supply high-quality fuels that meet Kenyan environmental standards. We also provide cleaner-energy options such as LPG and are committed to environmental responsibility throughout our operations.',
  },
]

export function Faq() {
  return (
    <div className="flex flex-col gap-5">
      <SectionHeading title="Frequently asked questions" />

      <Accordion className="border-t border-steel-200">
        {faqs.map((faq) => (
          <AccordionItem
            key={faq.question}
            value={faq.question}
            className="border-b border-steel-200"
          >
            <AccordionTrigger className="text-base font-medium text-brand-900 hover:no-underline">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-steel-600">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
