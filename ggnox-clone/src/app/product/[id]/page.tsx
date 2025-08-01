import Layout from '@/components/Layout'
import ProductDetail from '@/components/ProductDetail'
import Link from 'next/link'

// Mock data - em um app real, isso viria de uma API ou banco de dados
const getProductById = (id: string) => {
  const products = {
    '2100-robux-5': {
      id: '2100-robux-5',
      title: '2100 ROBUX',
      price: 35.90,
      rating: 4.5,
      reviewCount: 71,
      imageUrl: 'https://ext.same-assets.com/970856706/3043805994.png',
      category: 'Roblox',
      hasReflection: true,
      description: 'Compre 2100 ROBUX para Roblox e desbloqueie milhares de itens incríveis! Use para comprar roupas, acessórios, jogos e muito mais na plataforma Roblox.',
      features: [
        'Entrega automática em até 5 minutos',
        'Código válido para todas as plataformas',
        'Suporte 24/7 para qualquer dúvida',
        'Garantia de reembolso total',
        'Produto 100% original e seguro'
      ],
      howToUse: [
        'Acesse sua conta Roblox',
        'Vá para a seção "ROBUX"',
        'Clique em "Resgatar Código"',
        'Digite o código que você recebeu',
        'Aproveite seus ROBUX!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3043805994.png',
        'https://ext.same-assets.com/970856706/1100486993.png',
      ]
    },
    '2800-vbucks-13': {
      id: '2800-vbucks-13',
      title: '2800 VBUCKS',
      price: 35.90,
      originalPrice: 35.99,
      discount: 1,
      rating: 4.5,
      reviewCount: 37,
      imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
      category: 'Fortnite',
      hasReflection: true,
      description: 'Obtenha 2800 V-BUCKS para Fortnite e compre as melhores skins, danças, picaretas e passes de batalha! V-BUCKS são a moeda oficial do Fortnite.',
      features: [
        'V-BUCKS oficiais Epic Games',
        'Válido para todas as plataformas',
        'Entrega instantânea',
        'Sem risco de banimento',
        'Suporte Epic Games oficial'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código V-BUCKS',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2485294963.png',
        'https://ext.same-assets.com/970856706/3761820679.png',
      ]
    },
    '1200-vp-27': {
      id: '1200-vp-27',
      title: '1200 VP',
      price: 29.90,
      rating: 4.5,
      reviewCount: 99,
      imageUrl: 'https://ext.same-assets.com/970856706/2654323001.png',
      category: 'Valorant',
      hasReflection: true,
      description: 'Compre 1200 VP (Valorant Points) e desbloqueie skins exclusivas, passes de batalha e agentes no Valorant. A moeda oficial do jogo da Riot Games.',
      features: [
        'VP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o Valorant',
        'Clique na sua carteira VP',
        'Selecione "Resgatar Código"',
        'Cole o código recebido',
        'Confirme e use seus VP!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2654323001.png',
        'https://ext.same-assets.com/970856706/1877676622.png',
      ]
    },
    '2300-vp-28': {
      id: '2300-vp-28',
      title: '2300 VP',
      price: 54.90,
      rating: 4.5,
      reviewCount: 85,
      imageUrl: 'https://ext.same-assets.com/970856706/2654323001.png',
      category: 'Valorant',
      hasReflection: true,
      description: 'Compre 2300 VP (Valorant Points) e desbloqueie skins exclusivas, passes de batalha e agentes no Valorant. A moeda oficial do jogo da Riot Games.',
      features: [
        'VP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o Valorant',
        'Clique na sua carteira VP',
        'Selecione "Resgatar Código"',
        'Cole o código recebido',
        'Confirme e use seus VP!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2654323001.png',
        'https://ext.same-assets.com/970856706/1877676622.png',
      ]
    },
    'cala-angelical-32': {
      id: 'cala-angelical-32',
      title: 'CALA ANGELICAL',
      price: 49.90,
      originalPrice: 69.90,
      discount: 29,
      rating: 4.5,
      reviewCount: 152,
      imageUrl: 'https://ext.same-assets.com/970856706/2692171678.png',
      category: 'Free Fire',
      description: 'Skin lendária Cala Angelical para Free Fire! Uma das skins mais desejadas e exclusivas do jogo. Transforme seu personagem com este visual incrível.',
      features: [
        'Skin lendária exclusiva',
        'Efeitos visuais especiais',
        'Raridade extrema',
        'Entrega garantida',
        'Skin permanente'
      ],
      howToUse: [
        'Abra o Free Fire',
        'Vá para o Inventário',
        'Acesse "Personagens"',
        'Equipe a skin recebida',
        'Domine o jogo com estilo!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2692171678.png',
        'https://ext.same-assets.com/970856706/955353292.webp',
      ]
    },
    '1060-diamantes-33': {
      id: '1060-diamantes-33',
      title: '1060 DIAMANTES',
      price: 25.90,
      originalPrice: 34.90,
      discount: 26,
      rating: 4.5,
      reviewCount: 110,
      imageUrl: 'https://ext.same-assets.com/970856706/921618398.png',
      category: 'Free Fire',
      description: 'Compre 1060 Diamantes para Free Fire e compre skins, personagens, armas e muito mais! Diamantes são a moeda premium oficial do Free Fire.',
      features: [
        'Diamantes oficiais Garena',
        'Entrega em segundos',
        'Melhor preço garantido',
        'Suporte especializado',
        '100% seguro e confiável'
      ],
      howToUse: [
        'Abra o Free Fire',
        'Acesse a Loja',
        'Clique em "Recarregar"',
        'Selecione "Código de Resgate"',
        'Digite seu código e confirme!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/921618398.png',
        'https://ext.same-assets.com/970856706/1305371297.png',
      ]
    },
    'wild-cat-bundle-37': {
      id: 'wild-cat-bundle-37',
      title: 'Wild Cat [BUNDLE]',
      price: 179.90,
      originalPrice: 229.99,
      discount: 22,
      rating: 4.5,
      reviewCount: 27,
      imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
      category: 'Fortnite',
      description: 'O pacote WildCat para Nintendo Switch inclui a skin WildCat e 2.000 V-Bucks. Um dos pacotes mais raros e exclusivos para Fortnite.',
      features: [
        'Exclusivo para Nintendo Switch',
        'Inclui 2.000 V-Bucks',
        'Skin e acessórios WildCat',
        'Entrega rápida e segura',
        'Código 100% original'
      ],
      howToUse: [
        'Acesse a eShop no seu Nintendo Switch',
        'Selecione "Resgatar Código"',
        'Insira o código do pacote',
        'Confirme para adicionar à sua conta',
        'Abra o Fortnite e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3435921888.png',
      ]
    },
    '4400-vp-29': {
      id: '4400-vp-29',
      title: '4400 VP',
      price: 79.90,
      rating: 4.5,
      reviewCount: 53,
      imageUrl: 'https://ext.same-assets.com/970856706/2546785410.png',
      category: 'Valorant',
      hasReflection: true,
      description: 'Compre 4400 VP (Valorant Points) e turbine sua experiência no Valorant. Ideal para quem busca um grande pacote de moedas para comprar os melhores itens.',
      features: [
        'VP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o Valorant',
        'Clique na sua carteira VP',
        'Selecione "Resgatar Código"',
        'Cole o código recebido',
        'Confirme e use seus VP!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2546785410.png',
      ]
    },
    '5500-vp-30': {
      id: '5500-vp-30',
      title: '5500 VP',
      price: 89.90,
      originalPrice: 129.99,
      discount: 31,
      rating: 4.5,
      reviewCount: 47,
      imageUrl: 'https://ext.same-assets.com/970856706/349074574.png',
      category: 'Valorant',
      hasReflection: true,
      description: 'Com 5500 VP, você terá um arsenal de moedas para gastar no Valorant. Compre skins, passes de batalha e muito mais.',
      features: [
        'VP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o Valorant',
        'Clique na sua carteira VP',
        'Selecione "Resgatar Código"',
        'Cole o código recebido',
        'Confirme e use seus VP!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/349074574.png',
      ]
    },
    '11500-vp-31': {
      id: '11500-vp-31',
      title: '11500 VP',
      price: 119.90,
      originalPrice: 179.99,
      discount: 33,
      rating: 4.5,
      reviewCount: 30,
      imageUrl: 'https://ext.same-assets.com/970856706/3293354683.png',
      category: 'Valorant',
      hasReflection: true,
      description: 'O pacote definitivo de 11500 VP para os jogadores mais dedicados de Valorant. Tenha a liberdade de comprar qualquer item que desejar.',
      features: [
        'VP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o Valorant',
        'Clique na sua carteira VP',
        'Selecione "Resgatar Código"',
        'Cole o código recebido',
        'Confirme e use seus VP!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3293354683.png',
      ]
    },
    '1200-robux-3': {
      id: '1200-robux-3',
      title: '1200 ROBUX',
      price: 24.90,
      rating: 4,
      reviewCount: 108,
      imageUrl: 'https://ext.same-assets.com/970856706/4062219602.png',
      category: 'Roblox',
      hasReflection: true,
      description: 'Compre 1200 ROBUX e dê um up no seu avatar e nos seus jogos favoritos no Roblox. A diversão é garantida!',
      features: [
        'Entrega automática em até 5 minutos',
        'Código válido para todas as plataformas',
        'Suporte 24/7 para qualquer dúvida',
        'Garantia de reembolso total',
        'Produto 100% original e seguro'
      ],
      howToUse: [
        'Acesse sua conta Roblox',
        'Vá para a seção "ROBUX"',
        'Clique em "Resgatar Código"',
        'Digite o código que você recebeu',
        'Aproveite seus ROBUX!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/4062219602.png',
      ]
    },
    '1700-robux-4': {
      id: '1700-robux-4',
      title: '1700 ROBUX',
      price: 29.90,
      rating: 4.5,
      reviewCount: 86,
      imageUrl: 'https://ext.same-assets.com/970856706/1529431776.png',
      category: 'Roblox',
      hasReflection: true,
      description: '1700 ROBUX para você gastar como quiser no universo Roblox. Adquira itens exclusivos e melhore sua experiência de jogo.',
      features: [
        'Entrega automática em até 5 minutos',
        'Código válido para todas as plataformas',
        'Suporte 24/7 para qualquer dúvida',
        'Garantia de reembolso total',
        'Produto 100% original e seguro'
      ],
      howToUse: [
        'Acesse sua conta Roblox',
        'Vá para a seção "ROBUX"',
        'Clique em "Resgatar Código"',
        'Digite o código que você recebeu',
        'Aproveite seus ROBUX!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1529431776.png',
      ]
    },
    '3600-robux-6': {
      id: '3600-robux-6',
      title: '3600 ROBUX',
      price: 59.90,
      rating: 4.5,
      reviewCount: 47,
      imageUrl: 'https://ext.same-assets.com/970856706/1174847676.png',
      category: 'Roblox',
      hasReflection: true,
      description: 'Um pacote de 3600 ROBUX para levar sua diversão no Roblox a um novo patamar. Compre itens, acessórios e muito mais.',
      features: [
        'Entrega automática em até 5 minutos',
        'Código válido para todas as plataformas',
        'Suporte 24/7 para qualquer dúvida',
        'Garantia de reembolso total',
        'Produto 100% original e seguro'
      ],
      howToUse: [
        'Acesse sua conta Roblox',
        'Vá para a seção "ROBUX"',
        'Clique em "Resgatar Código"',
        'Digite o código que você recebeu',
        'Aproveite seus ROBUX!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1174847676.png',
      ]
    },
    '4500-robux-7': {
      id: '4500-robux-7',
      title: '4500 ROBUX',
      price: 79.90,
      originalPrice: 99.90,
      discount: 20,
      rating: 4.5,
      reviewCount: 104,
      imageUrl: 'https://ext.same-assets.com/970856706/3901487792.png',
      category: 'Roblox',
      hasReflection: true,
      description: 'Com 4500 ROBUX, as possibilidades são quase infinitas. Garanta já o seu pacote e aproveite tudo que o Roblox tem a oferecer.',
      features: [
        'Entrega automática em até 5 minutos',
        'Código válido para todas as plataformas',
        'Suporte 24/7 para qualquer dúvida',
        'Garantia de reembolso total',
        'Produto 100% original e seguro'
      ],
      howToUse: [
        'Acesse sua conta Roblox',
        'Vá para a seção "ROBUX"',
        'Clique em "Resgatar Código"',
        'Digite o código que você recebeu',
        'Aproveite seus ROBUX!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3901487792.png',
      ]
    },
    '7000-robux-8': {
      id: '7000-robux-8',
      title: '7000 ROBUX',
      price: 119.90,
      rating: 4.5,
      reviewCount: 70,
      imageUrl: 'https://ext.same-assets.com/970856706/1312605.png',
      category: 'Roblox',
      hasReflection: true,
      description: 'Um enorme pacote de 7000 ROBUX para os verdadeiros fãs de Roblox. Compre qualquer item que desejar e muito mais!',
      features: [
        'Entrega automática em até 5 minutos',
        'Código válido para todas as plataformas',
        'Suporte 24/7 para qualquer dúvida',
        'Garantia de reembolso total',
        'Produto 100% original e seguro'
      ],
      howToUse: [
        'Acesse sua conta Roblox',
        'Vá para a seção "ROBUX"',
        'Clique em "Resgatar Código"',
        'Digite o código que você recebeu',
        'Aproveite seus ROBUX!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1312605.png',
      ]
    },
    '10000-robux-9': {
      id: '10000-robux-9',
      title: '10000 ROBUX',
      price: 147.90,
      originalPrice: 297.99,
      discount: 50,
      rating: 4,
      reviewCount: 43,
      imageUrl: 'https://ext.same-assets.com/970856706/2873902474.png',
      category: 'Roblox',
      hasReflection: true,
      description: 'O pacote supremo de 10000 ROBUX. Para quem quer tudo e mais um pouco no Roblox. Aproveite esta oferta imperdível!',
      features: [
        'Entrega automática em até 5 minutos',
        'Código válido para todas as plataformas',
        'Suporte 24/7 para qualquer dúvida',
        'Garantia de reembolso total',
        'Produto 100% original e seguro'
      ],
      howToUse: [
        'Acesse sua conta Roblox',
        'Vá para a seção "ROBUX"',
        'Clique em "Resgatar Código"',
        'Digite o código que você recebeu',
        'Aproveite seus ROBUX!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2873902474.png',
      ]
    },
    '1380-rp-21': {
      id: '1380-rp-21',
      title: '1380 RP',
      price: 29.90,
      originalPrice: 39.90,
      discount: 25,
      rating: 4.5,
      reviewCount: 61,
      imageUrl: 'https://ext.same-assets.com/970856706/199269125.png',
      category: 'League of Legends',
      description: 'Adquira 1380 RP para League of Legends e compre skins, campeões e outros itens na loja do jogo.',
      features: [
        'RP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o cliente do League of Legends',
        'Acesse a Loja',
        'Clique em "Comprar RP"',
        'Selecione "Cartões e Códigos Pré-pagos"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/199269125.png',
      ]
    },
    '2800-rp-22': {
      id: '2800-rp-22',
      title: '2800 RP',
      price: 49.90,
      originalPrice: 67.99,
      discount: 27,
      rating: 4,
      reviewCount: 48,
      imageUrl: 'https://ext.same-assets.com/970856706/1001913973.png',
      category: 'League of Legends',
      description: 'Com 2800 RP, você pode garantir aquela skin épica que tanto deseja em League of Legends.',
      features: [
        'RP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o cliente do League of Legends',
        'Acesse a Loja',
        'Clique em "Comprar RP"',
        'Selecione "Cartões e Códigos Pré-pagos"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1001913973.png',
      ]
    },
    '4500-rp-23': {
      id: '4500-rp-23',
      title: '4500 RP',
      price: 83.90,
      originalPrice: 120.99,
      discount: 31,
      rating: 4.5,
      reviewCount: 33,
      imageUrl: 'https://ext.same-assets.com/970856706/595517691.png',
      category: 'League of Legends',
      description: 'Um pacote robusto de 4500 RP para você fazer a festa na loja de League of Legends.',
      features: [
        'RP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o cliente do League of Legends',
        'Acesse a Loja',
        'Clique em "Comprar RP"',
        'Selecione "Cartões e Códigos Pré-pagos"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/595517691.png',
      ]
    },
    '6500-rp-24': {
      id: '6500-rp-24',
      title: '6500 RP',
      price: 109.90,
      originalPrice: 147.99,
      discount: 26,
      rating: 4.5,
      reviewCount: 23,
      imageUrl: 'https://ext.same-assets.com/970856706/72920777.png',
      category: 'League of Legends',
      description: '6500 RP para garantir as melhores skins e itens para seus campeões favoritos em League of Legends.',
      features: [
        'RP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o cliente do League of Legends',
        'Acesse a Loja',
        'Clique em "Comprar RP"',
        'Selecione "Cartões e Códigos Pré-pagos"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/72920777.png',
      ]
    },
    '13500-rp-26': {
      id: '13500-rp-26',
      title: '13500 RP',
      price: 219.90,
      originalPrice: 299.99,
      discount: 27,
      rating: 4,
      reviewCount: 15,
      imageUrl: 'https://ext.same-assets.com/970856706/1052542191.png',
      category: 'League of Legends',
      description: 'O maior pacote de RP disponível. Com 13500 RP, você se torna uma lenda em League of Legends.',
      features: [
        'RP oficial da Riot Games',
        'Entrega automática e segura',
        'Válido para todas as regiões',
        'Sem taxa adicional',
        'Suporte Riot oficial'
      ],
      howToUse: [
        'Abra o cliente do League of Legends',
        'Acesse a Loja',
        'Clique em "Comprar RP"',
        'Selecione "Cartões e Códigos Pré-pagos"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1052542191.png',
      ]
    },
    '1000-vbucks-60': {
      id: '1000-vbucks-60',
      title: '1000 VBUCKS',
      price: 19.90,
      rating: 4.0,
      reviewCount: 45,
      imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
      category: 'Fortnite',
      hasReflection: true,
      description: 'O pacote inicial de 1000 V-Bucks, perfeito para comprar seus primeiros itens em Fortnite.',
      features: [
        'V-BUCKS oficiais Epic Games',
        'Válido para todas as plataformas',
        'Entrega instantânea',
        'Sem risco de banimento',
        'Suporte Epic Games oficial'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código V-BUCKS',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2485294963.png',
      ]
    },
    '5000-vbucks-61': {
      id: '5000-vbucks-61',
      title: '5000 VBUCKS',
      price: 89.90,
      originalPrice: 99.90,
      discount: 10,
      rating: 4.8,
      reviewCount: 89,
      imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
      category: 'Fortnite',
      hasReflection: true,
      description: 'Com 5000 V-Bucks, você terá um grande arsenal para gastar em Fortnite. Compre skins, passes de batalha e muito mais.',
      features: [
        'V-BUCKS oficiais Epic Games',
        'Válido para todas as plataformas',
        'Entrega instantânea',
        'Sem risco de banimento',
        'Suporte Epic Games oficial'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código V-BUCKS',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2485294963.png',
      ]
    },
    '13500-vbucks-62': {
      id: '13500-vbucks-62',
      title: '13500 VBUCKS',
      price: 199.90,
      originalPrice: 249.90,
      discount: 20,
      rating: 4.7,
      reviewCount: 23,
      imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
      category: 'Fortnite',
      hasReflection: true,
      description: 'O pacote supremo de 13500 V-Bucks. Para os jogadores que querem tudo e mais um pouco em Fortnite.',
      features: [
        'V-BUCKS oficiais Epic Games',
        'Válido para todas as plataformas',
        'Entrega instantânea',
        'Sem risco de banimento',
        'Suporte Epic Games oficial'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código V-BUCKS',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2485294963.png',
      ]
    },
    'battle-pass-s5-63': {
      id: 'battle-pass-s5-63',
      title: 'PASSE DE BATALHA SEASON 5',
      price: 19.90,
      rating: 4.9,
      reviewCount: 156,
      imageUrl: 'https://ext.same-assets.com/970856706/1147046466.png',
      category: 'Fortnite',
      description: 'Adquira o Passe de Batalha da Temporada 5 de Fortnite e desbloqueie recompensas exclusivas a cada nível.',
      features: [
        'Acesso a todas as recompensas da temporada',
        'Skins, V-Bucks e muito mais',
        'Entrega instantânea',
        'Válido para a temporada atual'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a seção do Passe de Batalha',
        'Clique em "Comprar Passe de Batalha"',
        'Confirme a compra'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1147046466.png',
      ]
    },
    'crew-pack-64': {
      id: 'crew-pack-64',
      title: 'FORTNITE CREW PACK',
      price: 29.90,
      rating: 4.6,
      reviewCount: 78,
      imageUrl: 'https://ext.same-assets.com/970856706/1147046466.png',
      category: 'Fortnite',
      description: 'Assine o Fortnite Crew e receba V-Bucks, o Passe de Batalha da temporada atual e um pacote de skins exclusivo todo mês.',
      features: [
        '1.000 V-Bucks todo mês',
        'Passe de Batalha incluso',
        'Pacote de skins exclusivo mensal',
        'Benefícios contínuos'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a seção do Fortnite Crew',
        'Clique em "Assinar"',
        'Confirme a assinatura'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1147046466.png',
      ]
    },
    'conta-rara-55': {
      id: 'conta-rara-55',
      title: 'CONTA RARA COM PASSE MERCENÁRIO, ANGELICAL E MUITO MAIS!',
      price: 89.99,
      originalPrice: 159.90,
      discount: 44,
      rating: 4.5,
      reviewCount: 85,
      imageUrl: 'https://ext.same-assets.com/970856706/1729484525.png',
      category: 'Free Fire Account',
      description: 'Uma conta rara de Free Fire com itens cobiçados, incluindo o Passe Mercenário e a skin Angelical.',
      features: [
        'Passe Mercenário',
        'Skin Angelical',
        'Diversos outros itens raros',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1729484525.png',
      ]
    },
    'conta-angelical-56': {
      id: 'conta-angelical-56',
      title: 'CONTA FREE FIRE COM ANGELICAL, STEAMPUNK, BARBINHA E MUITOO MAIS',
      price: 139.99,
      originalPrice: 270.00,
      discount: 48,
      rating: 4.5,
      reviewCount: 76,
      imageUrl: 'https://ext.same-assets.com/970856706/2217980053.png',
      category: 'Free Fire Account',
      description: 'Uma conta completa de Free Fire com a cobiçada skin Angelical, o pacote Steampunk, a Barbinha e muito mais.',
      features: [
        'Skin Angelical',
        'Pacote Steampunk',
        'Barbinha',
        'Diversos outros itens raros',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2217980053.png',
      ]
    },
    'conta-punhos-57': {
      id: 'conta-punhos-57',
      title: 'CONTA DE FREE FIRE COM ANGELICAL, PUNHOS E PASES RAROS',
      price: 169.99,
      originalPrice: 329.99,
      discount: 48,
      rating: 4.5,
      reviewCount: 62,
      imageUrl: 'https://ext.same-assets.com/970856706/2180289300.png',
      category: 'Free Fire Account',
      description: 'Esta conta de Free Fire é para quem gosta de lutar de perto. Vem com a skin Angelical e os raros Punhos de Gelo.',
      features: [
        'Skin Angelical',
        'Punhos de Gelo',
        'Passes de batalha raros',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/2180289300.png',
      ]
    },
    'conta-lendarios-58': {
      id: 'conta-lendarios-58',
      title: 'CONTA COM PASSES LENDÁRIOS, 4 ANGELICAIS, BARBINHA E ITENS EXCLUSIVOS!',
      price: 199.99,
      originalPrice: 549.99,
      discount: 64,
      rating: 4.5,
      reviewCount: 45,
      imageUrl: 'https://ext.same-assets.com/970856706/4155315870.png',
      category: 'Free Fire Account',
      description: 'A conta definitiva de Free Fire. Inclui 4 skins Angelicais, a Barbinha, passes de batalha lendários e muito mais.',
      features: [
        '4 skins Angelical (Azul, Branca, Amarela, Vermelha)',
        'Barbinha',
        'Passes de batalha lendários',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/4155315870.png',
      ]
    },
    'conta-black-knight-70': {
      id: 'conta-black-knight-70',
      title: 'CONTA FORTNITE BLACK KNIGHT + GHOUL TROOPER',
      price: 299.90,
      originalPrice: 399.90,
      discount: 25,
      rating: 4.9,
      reviewCount: 15,
      imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
      category: 'Fortnite Account',
      description: 'Uma conta de Fortnite extremamente rara, com as skins Black Knight e Ghoul Trooper.',
      features: [
        'Skin Black Knight',
        'Skin Ghoul Trooper',
        'Diversas outras skins e itens',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3225951777.png',
      ]
    },
    'conta-renegade-raider-71': {
      id: 'conta-renegade-raider-71',
      title: 'CONTA FORTNITE RENEGADE RAIDER + 50+ SKINS',
      price: 459.90,
      originalPrice: 599.90,
      discount: 23,
      rating: 4.8,
      reviewCount: 8,
      imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
      category: 'Fortnite Account',
      description: 'A lendária skin Renegade Raider em uma conta com mais de 50 outras skins. Um verdadeiro tesouro para colecionadores.',
      features: [
        'Skin Renegade Raider',
        'Mais de 50 skins adicionais',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3225951777.png',
      ]
    },
    'conta-skull-trooper-72': {
      id: 'conta-skull-trooper-72',
      title: 'CONTA FORTNITE SKULL TROOPER + PURPLE VARIANT',
      price: 189.90,
      originalPrice: 249.90,
      discount: 24,
      rating: 4.7,
      reviewCount: 23,
      imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
      category: 'Fortnite Account',
      description: 'A skin Skull Trooper com sua variante roxa rara. Uma conta para quem gosta de skins clássicas e exclusivas.',
      features: [
        'Skin Skull Trooper',
        'Variante roxa da Skull Trooper',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3225951777.png',
      ]
    },
    'conta-wonder-woman-73': {
      id: 'conta-wonder-woman-73',
      title: 'CONTA FORTNITE WONDER WOMAN + DC SKINS',
      price: 129.90,
      originalPrice: 169.90,
      discount: 24,
      rating: 4.5,
      reviewCount: 34,
      imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
      category: 'Fortnite Account',
      description: 'Uma conta de Fortnite com a skin da Mulher-Maravilha e outras skins da DC Comics.',
      features: [
        'Skin Mulher-Maravilha',
        'Outras skins da DC Comics',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3225951777.png',
      ]
    },
    'conta-travis-scott-74': {
      id: 'conta-travis-scott-74',
      title: 'CONTA FORTNITE TRAVIS SCOTT + ASTRONOMICAL SET',
      price: 149.90,
      originalPrice: 199.90,
      discount: 25,
      rating: 4.6,
      reviewCount: 28,
      imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
      category: 'Fortnite Account',
      description: 'A skin do Travis Scott com o conjunto Astronomical completo. Uma conta para os fãs do rapper e de Fortnite.',
      features: [
        'Skin Travis Scott',
        'Conjunto Astronomical completo',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3225951777.png',
      ]
    },
    'conta-midas-75': {
      id: 'conta-midas-75',
      title: 'CONTA FORTNITE MIDAS DOURADO + PASSES DE BATALHA',
      price: 199.90,
      originalPrice: 259.90,
      discount: 23,
      rating: 4.4,
      reviewCount: 19,
      imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
      category: 'Fortnite Account',
      description: 'A skin Midas Dourado em uma conta com vários passes de batalha. Uma conta valiosa para qualquer jogador de Fortnite.',
      features: [
        'Skin Midas Dourado',
        'Vários passes de batalha completos',
        'Entrega imediata dos dados da conta',
        'Conta segura e sem riscos'
      ],
      howToUse: [
        'Receba os dados de login da conta',
        'Acesse a conta no seu dispositivo',
        'Altere a senha e os dados de recuperação',
        'Aproveite sua nova conta!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3225951777.png',
      ]
    },
    'dark-legends-pack-65': {
      id: 'dark-legends-pack-65',
      title: 'DARK LEGENDS PACK',
      price: 49.90,
      originalPrice: 69.90,
      discount: 29,
      rating: 4.7,
      reviewCount: 89,
      imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
      category: 'Fortnite Bundle',
      description: 'O pacote Lendas Sombrias para Fortnite. Inclui skins e acessórios com tema sombrio.',
      features: [
        'Pacote de skins Lendas Sombrias',
        'Acessórios temáticos',
        'Entrega instantânea',
        'Código 100% original'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código do pacote',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3435921888.png',
      ]
    },
    'shadow-legends-pack-66': {
      id: 'shadow-legends-pack-66',
      title: 'SHADOW LEGENDS PACK',
      price: 79.90,
      originalPrice: 99.90,
      discount: 20,
      rating: 4.6,
      reviewCount: 54,
      imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
      category: 'Fortnite Bundle',
      description: 'O pacote Lendas das Sombras para Fortnite. Skins e acessórios com um toque sombrio e misterioso.',
      features: [
        'Pacote de skins Lendas das Sombras',
        'Acessórios temáticos',
        'Entrega instantânea',
        'Código 100% original'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código do pacote',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3435921888.png',
      ]
    },
    'frozen-legends-pack-67': {
      id: 'frozen-legends-pack-67',
      title: 'FROZEN LEGENDS PACK',
      price: 89.90,
      originalPrice: 119.90,
      discount: 25,
      rating: 4.8,
      reviewCount: 76,
      imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
      category: 'Fortnite Bundle',
      description: 'O pacote Lendas Congeladas para Fortnite. Congele seus inimigos com estas skins e acessórios gelados.',
      features: [
        'Pacote de skins Lendas Congeladas',
        'Acessórios temáticos',
        'Entrega instantânea',
        'Código 100% original'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código do pacote',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3435921888.png',
      ]
    },
    'lava-legends-pack-68': {
      id: 'lava-legends-pack-68',
      title: 'LAVA LEGENDS PACK',
      price: 59.90,
      originalPrice: 79.90,
      discount: 25,
      rating: 4.4,
      reviewCount: 42,
      imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
      category: 'Fortnite Bundle',
      description: 'O pacote Lendas de Lava para Fortnite. Aqueça o campo de batalha com estas skins e acessórios vulcânicos.',
      features: [
        'Pacote de skins Lendas de Lava',
        'Acessórios temáticos',
        'Entrega instantânea',
        'Código 100% original'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código do pacote',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3435921888.png',
      ]
    },
    'metal-team-leader-69': {
      id: 'metal-team-leader-69',
      title: 'METAL TEAM LEADER PACK',
      price: 39.90,
      originalPrice: 49.90,
      discount: 20,
      rating: 4.3,
      reviewCount: 38,
      imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
      category: 'Fortnite Bundle',
      description: 'O pacote Líder da Equipe de Metal para Fortnite. Uma skin de metal para liderar sua equipe à vitória.',
      features: [
        'Pacote de skins Líder da Equipe de Metal',
        'Acessórios temáticos',
        'Entrega instantânea',
        'Código 100% original'
      ],
      howToUse: [
        'Abra o Fortnite',
        'Vá para a Loja de Itens',
        'Clique em "Usar Código"',
        'Insira seu código do pacote',
        'Confirme e aproveite!'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3435921888.png',
      ]
    },
    '170-gemas-16': {
      id: '170-gemas-16',
      title: '170 GEMAS',
      price: 19.90,
      originalPrice: 21.99,
      discount: 10,
      rating: 4.5,
      reviewCount: 76,
      imageUrl: 'https://ext.same-assets.com/970856706/1123835598.png',
      category: 'Brawl Stars',
      description: 'Compre 170 gemas para Brawl Stars e adquira skins, caixas e o passe de batalha.',
      features: [
        'Gemas oficiais da Supercell',
        'Entrega instantânea',
        'Válido para todas as contas',
        'Suporte Supercell oficial'
      ],
      howToUse: [
        'Abra o Brawl Stars',
        'Acesse a Loja',
        'Selecione a quantidade de gemas',
        'Clique em "Resgatar Código"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1123835598.png',
      ]
    },
    '360-gemas-17': {
      id: '360-gemas-17',
      title: '360 GEMAS',
      price: 25.90,
      originalPrice: 49.90,
      discount: 48,
      rating: 4.5,
      reviewCount: 33,
      imageUrl: 'https://ext.same-assets.com/970856706/1817441406.png',
      category: 'Brawl Stars',
      description: 'Compre 360 gemas para Brawl Stars e dê um up na sua coleção de brawlers e skins.',
      features: [
        'Gemas oficiais da Supercell',
        'Entrega instantânea',
        'Válido para todas as contas',
        'Suporte Supercell oficial'
      ],
      howToUse: [
        'Abra o Brawl Stars',
        'Acesse a Loja',
        'Selecione a quantidade de gemas',
        'Clique em "Resgatar Código"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/1817441406.png',
      ]
    },
    '950-gemas-18': {
      id: '950-gemas-18',
      title: '950 GEMAS',
      price: 69.99,
      originalPrice: 129.99,
      discount: 46,
      rating: 4.5,
      reviewCount: 20,
      imageUrl: 'https://ext.same-assets.com/970856706/769083009.png',
      category: 'Brawl Stars',
      description: 'Um pacote de 950 gemas para Brawl Stars. Ideal para quem quer ter gemas de sobra para gastar.',
      features: [
        'Gemas oficiais da Supercell',
        'Entrega instantânea',
        'Válido para todas as contas',
        'Suporte Supercell oficial'
      ],
      howToUse: [
        'Abra o Brawl Stars',
        'Acesse a Loja',
        'Selecione a quantidade de gemas',
        'Clique em "Resgatar Código"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/769083009.png',
      ]
    },
    '2000-gemas-20': {
      id: '2000-gemas-20',
      title: '2000 GEMAS',
      price: 119.99,
      rating: 4.5,
      reviewCount: 12,
      imageUrl: 'https://ext.same-assets.com/970856706/3048043414.png',
      category: 'Brawl Stars',
      description: 'O pacote de 2000 gemas para Brawl Stars. O suficiente para comprar tudo o que você precisa e muito mais.',
      features: [
        'Gemas oficiais da Supercell',
        'Entrega instantânea',
        'Válido para todas as contas',
        'Suporte Supercell oficial'
      ],
      howToUse: [
        'Abra o Brawl Stars',
        'Acesse a Loja',
        'Selecione a quantidade de gemas',
        'Clique em "Resgatar Código"',
        'Insira o código e confirme'
      ],
      gallery: [
        'https://ext.same-assets.com/970856706/3048043414.png',
      ]
    }
  }

  return products[id as keyof typeof products] || null
}

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const product = getProductById(id)

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Produto não encontrado</h1>
          <p className="text-gray-400 mb-8">O produto que você está procurando não existe ou foi removido.</p>
          <Link href="/" className="bg-[#47a6a1] text-white px-6 py-3 rounded-lg hover:bg-[#306661] transition-colors">
            Voltar à página inicial
          </Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <ProductDetail product={product} />
    </Layout>
  )
}
