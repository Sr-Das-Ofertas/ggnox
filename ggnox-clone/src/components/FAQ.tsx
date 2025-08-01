'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqData = [
  {
    id: 1,
    question: 'É seguro e confiável?',
    answer: 'Sim! Priorizamos a segurança de nossos clientes em todas as etapas da compra. Utilizamos criptografia SSL no site, garantindo que suas informações e dados pessoais estejam protegidos durante a transação. Além disso, nosso sistema de pagamento é seguro e confiável, proporcionando uma experiência de compra sem riscos.',
  },
  {
    id: 2,
    question: 'Como recebo o produto?',
    answer: 'A entrega é automática e instantânea após a confirmação do pagamento. Além disso, você receberá os produtos diretamente no seu e-mail cadastrado e também poderá visualizá-los na tela de compra, garantindo total praticidade e agilidade.',
  },
  {
    id: 3,
    question: 'E se eu precisar de ajuda?',
    answer: 'Oferecemos diversas formas de garantir segurança e suporte ao cliente durante a compra, incluindo atendimento via Discord, Instagram e outros canais. Tudo isso de maneira prática, rápida e segura, com equipe disponível das 10h às 23h para oferecer o melhor suporte possível.',
  },
]

export default function FAQ() {
  const [openItem, setOpenItem] = useState<number | null>(null)

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id)
  }

  return (
    <section className="py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Perguntas Frequentes
          </h2>
          <p className="text-gray-400">
            Tire suas dúvidas sobre nossos produtos e serviços
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item) => (
            <FAQItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              isOpen={openItem === item.id}
              onToggle={() => toggleItem(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-[#2a2a2a] transition-colors duration-200"
      >
        <span className="font-medium text-white text-lg pr-4">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[#ccc0ab] transition-transform duration-200 flex-shrink-0 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="px-6 pb-6">
          <div className="border-t border-[#2a2a2a] pt-4">
            <p className="text-gray-300 leading-relaxed">
              {answer}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
