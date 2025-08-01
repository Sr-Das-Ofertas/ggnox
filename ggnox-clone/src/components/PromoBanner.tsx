import Image from 'next/image'

export default function PromoBanner() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-[#dd313a] to-[#ff4757] mx-4 my-6 rounded-lg">
      {/* Background pattern/texture */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] bg-repeat"></div>
      </div>

      <div className="relative z-10 px-6 py-8 text-center">
        {/* Logo/Brand */}
        <div className="mb-4">
          <h1 className="text-4xl md:text-5xl font-bold text-[#ccc0ab] tracking-wider drop-shadow-lg">
            Dexter Shop
          </h1>
        </div>

        {/* Discount section */}
        <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-4 border border-white/30">
          <div className="text-white mb-2">
            <span className="text-sm font-medium">DESCONTO DE</span>
          </div>
          <div className="text-5xl md:text-6xl font-bold text-white mb-2">
            10%
          </div>
          <div className="text-white">
            <span className="text-sm font-medium">EM TODA LOJA</span>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-white text-sm md:text-base font-medium">
          Use o cupom: <span className="bg-white text-[#dd313a] px-2 py-1 rounded font-bold">DESCONTO10</span>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-4 right-4 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>

      {/* Animated elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/50 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-white/50 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-white/50 rounded-full animate-pulse delay-500"></div>
      </div>
    </div>
  )
}
