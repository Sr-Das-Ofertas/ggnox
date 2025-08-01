'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle, Download, Mail, Phone, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUser, type Order } from '@/contexts/UserContext'

interface OrderConfirmationProps {
  orderId: string
}

export default function OrderConfirmation({ orderId }: OrderConfirmationProps) {
  const { getOrderById } = useUser()
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const foundOrder = getOrderById(orderId)
    if (foundOrder) {
      setOrder(foundOrder)
    }
  }, [orderId, getOrderById])

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date))
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Pedido não encontrado</h1>
        <p className="text-gray-400 mb-8">O pedido #{orderId} não foi encontrado</p>
        <Link href="/" className="bg-[#47a6a1] text-white px-6 py-3 rounded-lg hover:bg-[#306661] transition-colors">
          Voltar à página inicial
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Success Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-4">
          <CheckCircle className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
          Pedido Confirmado!
        </h1>
        <p className="text-gray-400 text-lg">
          Obrigado pela sua compra. Seu pedido foi processado com sucesso.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Info */}
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
            <h2 className="text-xl font-bold text-white mb-4">Informações do Pedido</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-gray-400 text-sm">Número do Pedido</div>
                <div className="font-bold text-white">#{order.id.toUpperCase()}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Data do Pedido</div>
                <div className="font-bold text-white">{formatDate(order.createdAt)}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Status</div>
                <div className="inline-block bg-yellow-500 text-black text-xs px-2 py-1 rounded font-bold">
                  PROCESSANDO
                </div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Método de Pagamento</div>
                <div className="font-bold text-white">{order.paymentMethod}</div>
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
            <h2 className="text-xl font-bold text-white mb-4">Dados do Cliente</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-gray-400 text-sm">Nome</div>
                <div className="font-medium text-white">{order.shippingAddress.name}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">E-mail</div>
                <div className="font-medium text-white">{order.shippingAddress.email}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">Telefone</div>
                <div className="font-medium text-white">{order.shippingAddress.phone}</div>
              </div>
              <div>
                <div className="text-gray-400 text-sm">CPF</div>
                <div className="font-medium text-white">{order.shippingAddress.document}</div>
              </div>
            </div>
          </div>

          {/* Products */}
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
            <h2 className="text-xl font-bold text-white mb-4">Produtos Adquiridos</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-[#2a2a2a] rounded-lg">
                  <div className="w-16 h-16 bg-[#3a3a3a] rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-400 text-sm mb-2">{item.category}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Qtd: {item.quantity}</span>
                      <span className="font-bold text-[#47a6a1]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
            <h2 className="text-xl font-bold text-white mb-4">Próximos Passos</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#47a6a1] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-white">Confirmação por E-mail</h3>
                  <p className="text-gray-400 text-sm">
                    Você receberá um e-mail de confirmação com todos os detalhes do pedido em até 5 minutos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#47a6a1] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-white">Entrega Automática</h3>
                  <p className="text-gray-400 text-sm">
                    Após a confirmação do pagamento, você receberá seus produtos digitais automaticamente por e-mail.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-[#47a6a1] rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-white">Suporte Disponível</h3>
                  <p className="text-gray-400 text-sm">
                    Nossa equipe está disponível 24/7 para ajudar com qualquer dúvida ou problema.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary & Actions */}
        <div className="lg:col-span-1">
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a] sticky top-4">
            <h3 className="text-xl font-bold text-white mb-4">Resumo do Pagamento</h3>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal:</span>
                <span>{formatPrice(order.total)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-lg border-t border-[#2a2a2a] pt-2">
                <span>Total Pago:</span>
                <span className="text-[#47a6a1]">{formatPrice(order.total)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full bg-[#47a6a1] hover:bg-[#306661] text-white">
                <Download className="w-4 h-4 mr-2" />
                Baixar Recibo
              </Button>

              <Link href="/profile/orders" className="block">
                <Button variant="outline" className="w-full border-[#2a2a2a] text-white hover:bg-[#2a2a2a]">
                  Ver Meus Pedidos
                </Button>
              </Link>

              <Link href="/" className="block">
                <Button variant="outline" className="w-full border-[#2a2a2a] text-white hover:bg-[#2a2a2a]">
                  Continuar Comprando
                </Button>
              </Link>
            </div>

            {/* Support Info */}
            <div className="border-t border-[#2a2a2a] pt-6 mt-6">
              <h4 className="font-semibold text-white mb-3">Precisa de Ajuda?</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <Mail className="w-4 h-4" />
                  <span>contato@dextershop.com</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <MessageCircle className="w-4 h-4" />
                  <span>Discord: /dextershop</span>
                </div>
                <div className="flex items-center gap-2 text-gray-300 text-sm">
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp: (11) 99999-9999</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
