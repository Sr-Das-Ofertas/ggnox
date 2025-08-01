import { Shield, Zap, Headphones, RotateCcw } from 'lucide-react'

const trustFeatures = [
  {
    icon: Shield,
    title: 'Compra Segura',
    description: 'Ambiente seguro para pagamentos online',
    color: 'text-green-400',
    bgColor: 'bg-green-400/10',
  },
  {
    icon: Zap,
    title: 'Envio Imediato',
    description: 'Envio imediato via E-mail após a compra',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/10',
  },
  {
    icon: Headphones,
    title: 'Suporte Profissional',
    description: 'Equipe de suporte das 10h às 23h diariamente',
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
  },
  {
    icon: RotateCcw,
    title: 'Entrega ou Reembolso',
    description: 'Caso haja qualquer tipo de problema, devolvemos seu dinheiro integralmente!',
    color: 'text-purple-400',
    bgColor: 'bg-purple-400/10',
  },
]

export default function TrustFeatures() {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Por que escolher a Dexter Shop?
          </h2>
          <p className="text-gray-400">
            Sua segurança e satisfação são nossa prioridade
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustFeatures.map((feature, index) => (
            <TrustFeatureCard key={index} {...feature} />
          ))}
        </div>

        {/* Additional trust badges */}
        <div className="mt-12 text-center">
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {/* SSL Badge */}
            <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2">
              <Shield className="w-5 h-5 text-green-400" />
              <span className="text-white text-sm font-medium">SSL Seguro</span>
            </div>

            {/* Payment methods */}
            <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2">
              <div className="w-5 h-5 bg-[#ccc0ab] rounded flex items-center justify-center">
                <span className="text-black text-xs font-bold">₿</span>
              </div>
              <span className="text-white text-sm font-medium">PIX Aceito</span>
            </div>

            {/* 24/7 support */}
            <div className="flex items-center gap-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2">
              <Headphones className="w-5 h-5 text-blue-400" />
              <span className="text-white text-sm font-medium">Suporte 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustFeatureCard({
  icon: Icon,
  title,
  description,
  color,
  bgColor,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  description: string
  color: string
  bgColor: string
}) {
  return (
    <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6 text-center hover:border-[#ccc0ab] transition-all duration-300 group">
      {/* Icon */}
      <div className={`w-16 h-16 ${bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>

      {/* Content */}
      <h3 className="font-semibold text-white text-lg mb-2 group-hover:text-[#ccc0ab] transition-colors">
        {title}
      </h3>
      <p className="text-gray-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}
