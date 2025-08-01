'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, ArrowLeft, CreditCard, Smartphone, Bitcoin, Lock, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCart } from '@/contexts/CartContext'
import { useUser } from '@/contexts/UserContext'
import { useNotification } from '@/contexts/NotificationContext'

interface CheckoutData {
  personalInfo: {
    name: string
    email: string
    phone: string
    document: string
  }
  paymentMethod: 'pix' | 'credit' | 'crypto'
  creditCard?: {
    number: string
    name: string
    expiry: string
    cvv: string
  }
}

const paymentMethods = [
  {
    id: 'pix',
    name: 'PIX',
    description: 'Pagamento instantâneo',
    icon: Smartphone,
    discount: 10,
  },
  {
    id: 'credit',
    name: 'Cartão de Crédito',
    description: 'Visa, Mastercard',
    icon: CreditCard,
    discount: 0,
  },
  {
    id: 'crypto',
    name: 'Criptomoeda',
    description: 'Bitcoin, USDT',
    icon: Bitcoin,
    discount: 5,
  },
]

export default function CheckoutForm() {
  const router = useRouter()
  const { state: cartState, clearCart } = useCart()
  const { state: userState, addOrder } = useUser()
  const { success, error } = useNotification()

  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [checkoutData, setCheckoutData] = useState<CheckoutData>({
    personalInfo: {
      name: userState.user?.name || '',
      email: userState.user?.email || '',
      phone: '',
      document: '',
    },
    paymentMethod: 'pix',
  })

  const selectedPaymentMethod = paymentMethods.find(pm => pm.id === checkoutData.paymentMethod)
  const discount = selectedPaymentMethod?.discount || 0
  const subtotal = cartState.total
  const discountAmount = (subtotal * discount) / 100
  const total = subtotal - discountAmount

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  const formatDocument = (value: string) => {
    // Format CPF: 000.000.000-00
    const cleaned = value.replace(/\D/g, '')
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')
  }

  const formatPhone = (value: string) => {
    // Format phone: (00) 00000-0000
    const cleaned = value.replace(/\D/g, '')
    return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
  }

  const formatCreditCard = (value: string) => {
    // Format credit card: 0000 0000 0000 0000
    const cleaned = value.replace(/\D/g, '')
    return cleaned.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const handlePersonalInfoChange = (field: keyof CheckoutData['personalInfo'], value: string) => {
    let formattedValue = value

    if (field === 'document') {
      formattedValue = formatDocument(value)
    } else if (field === 'phone') {
      formattedValue = formatPhone(value)
    }

    setCheckoutData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: formattedValue,
      }
    }))
  }

  const handleCreditCardChange = (field: string, value: string) => {
    let formattedValue = value

    if (field === 'number') {
      formattedValue = formatCreditCard(value)
    } else if (field === 'expiry') {
      // Format MM/YY
      const cleaned = value.replace(/\D/g, '')
      formattedValue = cleaned.replace(/(\d{2})(\d{2})/, '$1/$2')
    }

    setCheckoutData(prev => ({
      ...prev,
      creditCard: {
        ...prev.creditCard,
        [field]: formattedValue,
      }
    }))
  }

  const validatePersonalInfo = () => {
    const { name, email, phone, document } = checkoutData.personalInfo
    return name && email && phone && document &&
           email.includes('@') &&
           phone.length >= 14 &&
           document.length >= 14
  }

  const validateCreditCard = () => {
    if (checkoutData.paymentMethod !== 'credit') return true

    const { number, name, expiry, cvv } = checkoutData.creditCard || {}
    return number && name && expiry && cvv &&
           number.replace(/\s/g, '').length >= 16 &&
           expiry.length >= 5 &&
           cvv.length >= 3
  }

  const handleNextStep = () => {
    if (step === 1 && !validatePersonalInfo()) {
      error('Erro', 'Por favor, preencha todos os campos obrigatórios')
      return
    }

    if (step === 2 && !validateCreditCard()) {
      error('Erro', 'Por favor, preencha os dados do cartão corretamente')
      return
    }

    setStep(step + 1)
  }

  const handlePreviousStep = () => {
    setStep(step - 1)
  }

  const handleFinishOrder = async () => {
    setIsProcessing(true)

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000))

      // Create order
      const orderId = addOrder({
        userId: userState.user?.id || 'guest',
        items: cartState.items,
        total,
        status: 'processing',
        paymentMethod: selectedPaymentMethod?.name || 'PIX',
        shippingAddress: checkoutData.personalInfo,
      })

      // Clear cart
      clearCart()

      // Show success message
      success('Pedido realizado!', 'Você receberá um email de confirmação em breve')

      // Redirect to order confirmation
      router.push(`/order-confirmation/${orderId}`)

    } catch (err) {
      error('Erro no pagamento', 'Tente novamente ou entre em contato com o suporte')
    } finally {
      setIsProcessing(false)
    }
  }

  if (cartState.items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Carrinho Vazio</h1>
        <p className="text-gray-400 mb-8">Adicione produtos ao carrinho para finalizar a compra</p>
        <Link href="/" className="bg-[#47a6a1] text-white px-6 py-3 rounded-lg hover:bg-[#306661] transition-colors">
          Continuar Comprando
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-8">
        <Link href="/" className="text-gray-400 hover:text-[#ccc0ab] transition-colors">
          Página inicial
        </Link>
        <ChevronRight className="w-4 h-4 text-gray-500" />
        <span className="text-white font-medium">Checkout</span>
      </nav>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-8">
          {[1, 2, 3].map((stepNum) => (
            <div key={stepNum} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                step >= stepNum ? 'bg-[#47a6a1] text-white' : 'bg-[#2a2a2a] text-gray-400'
              }`}>
                {step > stepNum ? <Check className="w-5 h-5" /> : stepNum}
              </div>
              <span className={`ml-2 ${step >= stepNum ? 'text-white' : 'text-gray-400'}`}>
                {stepNum === 1 && 'Dados Pessoais'}
                {stepNum === 2 && 'Pagamento'}
                {stepNum === 3 && 'Confirmação'}
              </span>
              {stepNum < 3 && (
                <div className={`w-16 h-0.5 ml-4 ${
                  step > stepNum ? 'bg-[#47a6a1]' : 'bg-[#2a2a2a]'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Step 1: Personal Information */}
          {step === 1 && (
            <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
              <h2 className="text-2xl font-bold text-white mb-6">Dados Pessoais</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white mb-2 block">Nome Completo *</Label>
                  <Input
                    type="text"
                    value={checkoutData.personalInfo.name}
                    onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
                    className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                    placeholder="João Silva"
                  />
                </div>

                <div>
                  <Label className="text-white mb-2 block">E-mail *</Label>
                  <Input
                    type="email"
                    value={checkoutData.personalInfo.email}
                    onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                    className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                    placeholder="joao@email.com"
                  />
                </div>

                <div>
                  <Label className="text-white mb-2 block">Telefone *</Label>
                  <Input
                    type="tel"
                    value={checkoutData.personalInfo.phone}
                    onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                    className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div>
                  <Label className="text-white mb-2 block">CPF *</Label>
                  <Input
                    type="text"
                    value={checkoutData.personalInfo.document}
                    onChange={(e) => handlePersonalInfoChange('document', e.target.value)}
                    className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                    placeholder="000.000.000-00"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-6">
                <Button
                  onClick={handleNextStep}
                  className="bg-[#47a6a1] hover:bg-[#306661] text-white"
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Payment Method */}
          {step === 2 && (
            <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
              <h2 className="text-2xl font-bold text-white mb-6">Método de Pagamento</h2>

              {/* Payment Methods */}
              <div className="space-y-4 mb-6">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setCheckoutData(prev => ({ ...prev, paymentMethod: method.id as any }))}
                    className={`w-full p-4 rounded-lg border transition-colors text-left ${
                      checkoutData.paymentMethod === method.id
                        ? 'border-[#47a6a1] bg-[#47a6a1]/10'
                        : 'border-[#2a2a2a] hover:border-[#3a3a3a]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <method.icon className="w-6 h-6 text-[#47a6a1]" />
                        <div>
                          <div className="font-semibold text-white">{method.name}</div>
                          <div className="text-sm text-gray-400">{method.description}</div>
                        </div>
                      </div>
                      {method.discount > 0 && (
                        <div className="bg-[#47a6a1] text-white text-xs px-2 py-1 rounded">
                          -{method.discount}%
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Credit Card Form */}
              {checkoutData.paymentMethod === 'credit' && (
                <div className="border-t border-[#2a2a2a] pt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Dados do Cartão</h3>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-white mb-2 block">Número do Cartão *</Label>
                      <Input
                        type="text"
                        value={checkoutData.creditCard?.number || ''}
                        onChange={(e) => handleCreditCardChange('number', e.target.value)}
                        className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                        placeholder="0000 0000 0000 0000"
                        maxLength={19}
                      />
                    </div>

                    <div>
                      <Label className="text-white mb-2 block">Nome no Cartão *</Label>
                      <Input
                        type="text"
                        value={checkoutData.creditCard?.name || ''}
                        onChange={(e) => handleCreditCardChange('name', e.target.value)}
                        className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                        placeholder="JOÃO SILVA"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-white mb-2 block">Validade *</Label>
                        <Input
                          type="text"
                          value={checkoutData.creditCard?.expiry || ''}
                          onChange={(e) => handleCreditCardChange('expiry', e.target.value)}
                          className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                          placeholder="MM/AA"
                          maxLength={5}
                        />
                      </div>

                      <div>
                        <Label className="text-white mb-2 block">CVV *</Label>
                        <Input
                          type="text"
                          value={checkoutData.creditCard?.cvv || ''}
                          onChange={(e) => handleCreditCardChange('cvv', e.target.value)}
                          className="bg-[#2a2a2a] border-[#3a3a3a] text-white"
                          placeholder="123"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between mt-6">
                <Button
                  onClick={handlePreviousStep}
                  variant="outline"
                  className="border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>

                <Button
                  onClick={handleNextStep}
                  className="bg-[#47a6a1] hover:bg-[#306661] text-white"
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
              <h2 className="text-2xl font-bold text-white mb-6">Confirmação do Pedido</h2>

              {/* Personal Info Summary */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">Dados Pessoais</h3>
                <div className="bg-[#2a2a2a] rounded-lg p-4">
                  <p className="text-gray-300">
                    <span className="font-medium">Nome:</span> {checkoutData.personalInfo.name}
                  </p>
                  <p className="text-gray-300">
                    <span className="font-medium">E-mail:</span> {checkoutData.personalInfo.email}
                  </p>
                  <p className="text-gray-300">
                    <span className="font-medium">Telefone:</span> {checkoutData.personalInfo.phone}
                  </p>
                </div>
              </div>

              {/* Payment Method Summary */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-3">Método de Pagamento</h3>
                <div className="bg-[#2a2a2a] rounded-lg p-4 flex items-center gap-3">
                  <selectedPaymentMethod.icon className="w-6 h-6 text-[#47a6a1]" />
                  <div>
                    <div className="font-medium text-white">{selectedPaymentMethod.name}</div>
                    <div className="text-sm text-gray-400">{selectedPaymentMethod.description}</div>
                  </div>
                  {selectedPaymentMethod.discount > 0 && (
                    <div className="ml-auto bg-[#47a6a1] text-white text-xs px-2 py-1 rounded">
                      -{selectedPaymentMethod.discount}% desconto
                    </div>
                  )}
                </div>
              </div>

              {/* Security Notice */}
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 text-green-400 mb-2">
                  <Lock className="w-5 h-5" />
                  <span className="font-medium">Pagamento Seguro</span>
                </div>
                <p className="text-green-300 text-sm">
                  Seus dados estão protegidos com criptografia SSL. A entrega é automática via e-mail.
                </p>
              </div>

              <div className="flex justify-between">
                <Button
                  onClick={handlePreviousStep}
                  variant="outline"
                  className="border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
                  disabled={isProcessing}
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar
                </Button>

                <Button
                  onClick={handleFinishOrder}
                  className="bg-[#47a6a1] hover:bg-[#306661] text-white"
                  disabled={isProcessing}
                >
                  {isProcessing ? 'Processando...' : 'Finalizar Pedido'}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a] sticky top-4">
            <h3 className="text-xl font-bold text-white mb-4">Resumo do Pedido</h3>

            {/* Cart Items */}
            <div className="space-y-3 mb-6">
              {cartState.items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div className="w-12 h-12 bg-[#2a2a2a] rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-white text-sm">{item.title}</h4>
                    <p className="text-gray-400 text-xs">{item.category}</p>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-gray-400 text-sm">Qtd: {item.quantity}</span>
                      <span className="text-[#47a6a1] font-bold text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Summary */}
            <div className="border-t border-[#2a2a2a] pt-4 space-y-2">
              <div className="flex justify-between text-gray-300">
                <span>Subtotal:</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Desconto ({discount}%):</span>
                  <span>-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-white font-bold text-lg border-t border-[#2a2a2a] pt-2">
                <span>Total:</span>
                <span className="text-[#47a6a1]">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="mt-6 pt-6 border-t border-[#2a2a2a]">
              <div className="flex items-center gap-2 text-green-400 text-sm mb-2">
                <Check className="w-4 h-4" />
                <span>Entrega automática via e-mail</span>
              </div>
              <div className="flex items-center gap-2 text-green-400 text-sm mb-2">
                <Check className="w-4 h-4" />
                <span>Pagamento 100% seguro</span>
              </div>
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <Check className="w-4 h-4" />
                <span>Suporte 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
