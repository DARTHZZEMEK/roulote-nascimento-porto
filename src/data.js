export const BUSINESS = {
  slug: 'roulote-nascimento-porto',
  storageKey: 'roulote_nascimento_cart_v1',
  name: 'Roulote Nascimento · Porto',
  shortName: 'Roulote Nascimento',
  neighborhood: 'Av. de Paiva Couceiro · Porto',
  tagline: 'Bifanas tradicionais, cachorros, hambúrgueres na chapa, pregos no pão e kebabs todos os dias das 19h às 05h.',
  heroImage: '/images/hero.webp',
  heroAlt: 'Bifanas, cachorros e hambúrgueres da Roulote Nascimento no Porto',
  heroOverlay: 'linear-gradient(100deg,rgba(18,14,12,0.94)_0%,rgba(18,14,12,0.74)_52%,rgba(18,14,12,0.42)_100%)',
  address: 'Av. de Paiva Couceiro 1000, 4300-000 Porto, Portugal',
  mapsUrl: 'https://www.google.com/maps/place/Roulote+Nascimento/@41.1580112,-8.6220554,13z/data=!4m10!1m2!2m1!1sroulotte+Porto+Portugal!3m6!1s0xd2465312f092231:0xb17cfd0e89bba019!8m2!3d41.1400665!4d-8.5936071',
  hoursText: 'Todos os dias · 19h às 05h',
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 19h',
  rating: '4,4',
  ratingLabel: '4,4 no Google · Porto',
  // WhatsApp de demonstração (substituir por 351961581041 na ativação oficial)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Bifanas & Sandes', categoryId: 'sandes' },
  secondaryCta: { label: 'Cachorros, Burgers & Kebabs', categoryId: 'burgers' },
  searchPlaceholder: 'Procurar bifana, prego, cachorro, hambúrguer, kebab, sangria...',
  emptySearchHint: 'Experimente procurar por bifana, prego, cachorro, hambúrguer, kebab ou sangria.',
  footerSubtext: 'Aberto todas as noites no Porto das 19h às 05h — para levar ou comer no local.',
  paymentSummary: 'MB Way, Multibanco, Dinheiro',
  orderTypes: [{ id: 'retirada', label: 'Para levar' }, { id: 'mesa', label: 'No local' }],
  payments: ['MB Way', 'Multibanco', 'Dinheiro'],
  highlights: [
    'Preçário completo em Euro: Bifanas desde 3,50 €, Cachorros desde 3,50 €, Pregos e Kebabs',
    'Aberto todas as noites até às 05h da manhã na Av. de Paiva Couceiro',
    'Pedido rápido para o WhatsApp sem comissões de aplicações',
  ],
  upgradeOffer: null,
  tutorialTitle: 'Como esta ementa faz a Roulote Nascimento vender mais',
  tutorialSteps: [
    { id: 'maps', iconName: 'smartphone', badge: '1 · Link oficial no Google Maps (61 críticas · 4,4 ★)', title: 'Toda a ementa organizada no telemóvel em 2 segundos', desc: 'Bifanas, Sandes, Cachorros, Hambúrgueres, Pregos, Kebabs e Bebidas com os preços reais em Euro, fáceis de consultar à noite no telemóvel.', tip: 'Funciona no Google Maps, Instagram e QR Code na roulote.' },
    { id: 'ticket', iconName: 'trending', badge: '2 · Extras de ovo, bacon e bebidas somam sozinhos', title: 'Personalização simples que aumenta o valor de cada pedido', desc: 'O cliente escolhe se quer com ovo, bacon, ingrediente extra (+0,60 €) e bebida antes de enviar.', tip: 'Menos perguntas ao balcão nas horas de maior movimento.' },
    { id: 'whatsapp', iconName: 'message', badge: '3 · Pedido pronto para ir para a chapa', title: 'Resumo limpo no WhatsApp sem falhas', desc: 'Tudo organizado para preparar rápido.', sample: ['*NOVO PEDIDO - ROULOTE NASCIMENTO*', '*Cliente:* Diogo · *Modalidade:* Para levar', '- 1x Bifana Especial (5,00 €)', '- 1x Hambúrguer de Frango c/ Ovo e Bacon (6,00 €)', '- 1x Sangria 0,5L (4,00 €)', '*Total:* 15,00 € · *Pagamento:* MB Way'].join('\n') },
    { id: 'lucro', iconName: 'zap', badge: '4 · Zero comissões + atualização rápida', title: '100% da margem fica com a Roulote Nascimento', desc: 'Sem comissões por pedido e com manutenção mensal incluída para atualizar qualquer preço.', tip: 'Experimente simular um pedido agora!' },
  ],
}

export const CATEGORIES = [
  { id: 'sandes', name: 'Sandes, Bifanas & Pregos', subtitle: 'Clássicos da roulote feitos na hora desde 2,50 €' },
  { id: 'burgers', name: 'Cachorros, Hambúrgueres & Kebabs', subtitle: 'Opções bem servidas na chapa ou no pão pita' },
  { id: 'bebidas', name: 'Bebidas & Sangria', subtitle: 'Cervejas, refrigerantes 1,5L, Red Bull, sangria e café' },
]

export const FEATURED_IDS = ['bifana-especial', 'cachorro-bifana', 'prego-grande', 'kebab-pita']
export const CROSS_SELL_DRINK_IDS = ['cerveja-rn', 'sangria-rn', 'sumos-rn']

const EXTRA_RN = { id: 'extra', label: 'Extras', hint: 'Opcional · Pago', type: 'multi', defaults: [], choices: [{ label: 'Ingrediente extra', delta: 0.6 }, { label: 'Saco de plástico', delta: 0.1 }] }

export const ITEMS = [
  { id: 'bifana-especial', category: 'sandes', name: 'Bifana (Pequena, Grande ou Especial)', price: 3.5, tag: 'Clássica', image: '/images/churrasco-pao.webp', desc: 'Bifana suculenta no pão — escolha o tamanho ideal.', options: [{ id: 'tam', label: 'Tamanho', hint: 'Escolha 1', type: 'single', defaults: [1], choices: [{ label: 'Bifana Pequena', delta: 0 }, { label: 'Bifana Grande', delta: 1 }, { label: 'Bifana Especial', delta: 1.5 }] }, EXTRA_RN] },
  { id: 'prego-grande', category: 'sandes', name: 'Prego no Pão (Pequeno ou Grande)', price: 4.5, tag: 'Popular', image: '/images/contra-file.webp', desc: 'Prego grelhado na chapa com opção de ovo.', options: [{ id: 'opc', label: 'Opção', hint: 'Escolha 1', type: 'single', defaults: [2], choices: [{ label: 'Prego Pequeno', delta: 0 }, { label: 'Prego Pequeno c/ Ovo', delta: 0.5 }, { label: 'Prego Grande', delta: 1 }, { label: 'Prego Grande c/ Ovo', delta: 1.5 }] }, EXTRA_RN] },
  { id: 'sandes-panado', category: 'sandes', name: 'Sandes de Panado / Americana', price: 4.0, image: '/images/frango-milanesa.webp', desc: 'Sandes Americana (4,00 €), Panado (4,50 €) ou Panado c/ Ovo (5,00 €).', options: [{ id: 'opc', label: 'Escolha', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Sandes Americana', delta: 0 }, { label: 'Sandes de Panado', delta: 0.5 }, { label: 'Sandes de Panado c/ Ovo', delta: 1 }] }] },
  { id: 'sandes-mista', category: 'sandes', name: 'Sandes Mista / Fiambre / Ovo', price: 2.5, image: '/images/x-salada.webp', desc: 'Sandes de Ovo (2,50 €), Fiambre (3,00 €) ou Mista (3,50 €).', options: [{ id: 'opc', label: 'Escolha', hint: 'Escolha 1', type: 'single', defaults: [2], choices: [{ label: 'Sandes de Ovo', delta: 0 }, { label: 'Sandes de Fiambre', delta: 0.5 }, { label: 'Sandes Mista', delta: 1 }] }] },

  { id: 'cachorro-bifana', category: 'burgers', name: 'Cachorro da Roulote', price: 3.5, tag: 'Desde 3,50 €', image: '/images/dogao-especial.webp', desc: 'Cachorro Pequeno (3,50 €), Normal (4,50 €), com Ovo/Bacon (5,00 €) ou com Bifana (5,50 €).', options: [{ id: 'opc', label: 'Escolha', hint: 'Escolha 1', type: 'single', defaults: [1], choices: [{ label: 'Cachorro Pequeno', delta: 0 }, { label: 'Cachorro Normal', delta: 1 }, { label: 'Cachorro c/ Ovo', delta: 1.5 }, { label: 'Cachorro c/ Bacon', delta: 1.5 }, { label: 'Cachorro c/ Bifana', delta: 2 }] }, EXTRA_RN] },
  { id: 'hamburger-chapa', category: 'burgers', name: 'Hambúrguer na Chapa', price: 4.5, image: '/images/x-bacon.webp', desc: 'Simples, com Ovo/Bacon, Duplo ou com Cachorro.', options: [{ id: 'opc', label: 'Escolha', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Hambúrguer Simples', delta: 0 }, { label: 'Hambúrguer c/ Ovo ou Bacon', delta: 0.5 }, { label: 'Hambúrguer c/ Ovo e Bacon', delta: 1 }, { label: 'Hambúrguer Duplo ou c/ Cachorro', delta: 2.5 }] }, EXTRA_RN] },
  { id: 'hamburger-frango', category: 'burgers', name: 'Hambúrguer de Frango', price: 5.0, image: '/images/crispy.webp', desc: 'De Frango simples, com Ovo, Bacon ou completo.', options: [{ id: 'opc', label: 'Escolha', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Frango Simples', delta: 0 }, { label: 'Frango c/ Ovo ou Bacon', delta: 0.5 }, { label: 'Frango c/ Ovo e Bacon', delta: 1 }] }] },
  { id: 'kebab-pita', category: 'burgers', name: 'Kebab (Pão Pita ou Box)', price: 5.5, tag: 'Kebab', image: '/images/bacon-bomb.webp', desc: 'Kebab no Pão Pita (5,50 €) ou Kebab Box (6,50 €).', options: [{ id: 'opc', label: 'Formato', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Kebab Pão Pita', delta: 0 }, { label: 'Kebab Box', delta: 1 }] }] },

  { id: 'cerveja-rn', category: 'bebidas', name: 'Cervejas & Red Bull', price: 1.6, image: '/images/cerveja.webp', desc: 'Bem geladas.', options: [{ id: 'opc', label: 'Escolha', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Cerveja 1,60 €', delta: 0 }, { label: 'Cerveja Especial 2,00 €', delta: 0.4 }, { label: 'Red Bull 3,00 €', delta: 1.4 }] }] },
  { id: 'sangria-rn', category: 'bebidas', name: 'Sangria Fresca (0,25L ou 0,5L)', price: 2.0, image: '/images/caipirinha.webp', desc: 'Refrescante.', options: [{ id: 'tam', label: 'Tamanho', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: '0,25L', delta: 0 }, { label: '0,5L', delta: 2 }] }] },
  { id: 'sumos-rn', category: 'bebidas', name: 'Sumos, Refris 1,5L & Água', price: 2.0, image: '/images/refri-2l.webp', desc: 'Sumol, Coca-Cola, 7Up, águas ou café.', options: [{ id: 'opc', label: 'Escolha', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Sumos (Lata)', delta: 0 }, { label: 'Sumol / Coca-Cola / 7Up 1,5L', delta: 1.5 }, { label: 'Água 1,00 €', delta: -1 }, { label: 'Café 0,80 €', delta: -1.2 }] }] },
]

export function formatBRL(value) { return Number(value).toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' }) }
export function isOpenNow() { const h = new Date().getHours(); return h >= 19 || h < 5 }
