import type { Tenant, TenantMarket } from '@/lib/tenant'

export type Dish = {
  id: string
  n: string
  name: string
  sub: string
  price: string
  img: string
}

export type GalleryImage = {
  src: string
  cap: string
  span: string
}

type MarketContent = {
  marqueeItems: string[]
  dishesIntro: string
  menuIntro: string
  galleryCopy: string
  reserveNote: string
  reserveConfirm: string
  courses: Dish[]
  galleryImages: GalleryImage[]
}

const CONTENT: Record<TenantMarket, MarketContent> = {
  co: {
    marqueeItems: [
      'Arepa al carbon',
      'Aguardiente y sobremesa',
      'Menu para compartir',
      'Reservas abiertas',
    ],
    dishesIntro:
      'La carta cambia con temporada y plaza, pero siempre deja claro lo importante: maiz, guiso, brasa, aji y platos que se comparten facil.',
    menuIntro:
      'Una carta flexible para cocina colombiana contemporanea: platos al centro, brasas suaves, sopas de casa y sobremesa larga.',
    galleryCopy:
      'Una direccion visual sobria para subdominios vivos: cambia el pais, la ciudad y el restaurante, pero se mantiene el mismo sistema.',
    reserveNote:
      'Formularios listos para conectar con WhatsApp, email o un motor de reservas real sin cambiar la experiencia visual.',
    reserveConfirm:
      'Confirmaremos la mesa por telefono o WhatsApp.',
    courses: [
      { id: 'arepa-choclo', n: '01', name: 'Arepa de choclo y queso', sub: 'Maiz dulce / queso costeño / mantequilla', price: '$22k', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80' },
      { id: 'empanadas-ajiaco', n: '02', name: 'Empanadas de ajiaco', sub: 'Pollo / papa criolla / aji de la casa', price: '$28k', img: 'https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=900&q=80' },
      { id: 'posta-cartagenera', n: '03', name: 'Posta cartagenera', sub: 'Jugo oscuro / arroz con coco / platano', price: '$54k', img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=900&q=80' },
      { id: 'ajiaco-corto', n: '04', name: 'Ajiaco corto de la casa', sub: 'Guasca / alcaparra / crema / aguacate', price: '$42k', img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=80' },
      { id: 'sobrebarriga-brasa', n: '05', name: 'Sobrebarriga a la brasa', sub: 'Hogao / yuca / ensalada criolla', price: '$58k', img: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=900&q=80' },
      { id: 'aborrajado', n: '06', name: 'Aborrajado de queso', sub: 'Platano maduro / queso / miel de panela', price: '$26k', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&q=80' },
      { id: 'tres-leches', n: '07', name: 'Tres leches de cafe', sub: 'Crema / cafe de casa / textura suave', price: '$24k', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=900&q=80' },
    ],
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1400&q=80', cap: 'Salon con luz baja', span: 'md:col-span-7 aspect-[16/10]' },
      { src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=1000&q=80', cap: 'Mesa servida', span: 'md:col-span-5 aspect-[4/5]' },
      { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&q=80', cap: 'Cocina abierta', span: 'md:col-span-5 aspect-[4/5]' },
      { src: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=1400&q=80', cap: 'Brasa y humo', span: 'md:col-span-7 aspect-[16/10]' },
    ],
  },
  esp: {
    marqueeItems: [
      'Croqueta melosa',
      'Vermu y barra',
      'Arroz de temporada',
      'Reservas abiertas',
    ],
    dishesIntro:
      'La carta sube el tono de barra y sala: croquetas, brasas, arroz y postres de cuchara con identidad madrileña.',
    menuIntro:
      'Una carta pensada para Espana: cocina de mercado, tapas serias, platos para compartir y final dulce sin complicaciones.',
    galleryCopy:
      'El mismo sistema visual soporta barrios, ciudades y conceptos distintos sin perder claridad comercial ni personalidad local.',
    reserveNote:
      'La base esta preparada para conectar reservas por telefono, WhatsApp o una herramienta de sala cuando haga falta.',
    reserveConfirm:
      'Confirmaremos la mesa por telefono o mensaje.',
    courses: [
      { id: 'croqueta-jamon', n: '01', name: 'Croqueta de jamon iberico', sub: 'Bechamel fina / corte crujiente / limon', price: '€4.5', img: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=900&q=80' },
      { id: 'ensaladilla', n: '02', name: 'Ensaladilla de ventresca', sub: 'Patata / atun / piparra', price: '€11', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80' },
      { id: 'tortilla-trufada', n: '03', name: 'Tortilla trufada melosa', sub: 'Huevo / patata / trufa', price: '€14', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&q=80' },
      { id: 'arroz-seco', n: '04', name: 'Arroz seco de marisco', sub: 'Caldo corto / gamba / alioli', price: '€22', img: 'https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=900&q=80' },
      { id: 'presa-iberica', n: '05', name: 'Presa iberica a la brasa', sub: 'Pimiento asado / jugo / sal de humo', price: '€24', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80' },
      { id: 'tarta-queso', n: '06', name: 'Tarta de queso tostada', sub: 'Centro cremoso / vainilla / sal', price: '€8', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80' },
      { id: 'flan-cafe', n: '07', name: 'Flan de cafe y nata', sub: 'Caramelo suave / crema fria', price: '€7', img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900&q=80' },
    ],
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80', cap: 'Sala larga y luz de barra', span: 'md:col-span-7 aspect-[16/10]' },
      { src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1000&q=80', cap: 'Vermut y aperitivo', span: 'md:col-span-5 aspect-[4/5]' },
      { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80', cap: 'Pases de cocina', span: 'md:col-span-5 aspect-[4/5]' },
      { src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1400&q=80', cap: 'Mesa de noche', span: 'md:col-span-7 aspect-[16/10]' },
    ],
  },
  mxn: {
    marqueeItems: [
      'Tortilla al comal',
      'Mezcal y barra',
      'Salsas de la casa',
      'Reservas abiertas',
    ],
    dishesIntro:
      'La carta entra por tortilla, humo y salsa: antojitos, brasas, fondos y postres con guiños de Ciudad de Mexico.',
    menuIntro:
      'Una carta pensada para Mexico: cocina de antojo, maiz, fuego, mezcal y platos de sala listos para compartir.',
    galleryCopy:
      'Cada subdominio puede moverse entre taqueria fina, cocina de barrio o comedor de autor sin romper el sistema base.',
    reserveNote:
      'El flujo esta listo para enlazar reservas por WhatsApp, email o una operacion continua de mensajes.',
    reserveConfirm:
      'Confirmaremos la mesa por telefono o WhatsApp.',
    courses: [
      { id: 'guacamole-brasa', n: '01', name: 'Guacamole tatemado', sub: 'Aguacate / chile serrano / totopo', price: '$165', img: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=900&q=80' },
      { id: 'taco-suadero', n: '02', name: 'Taco de suadero', sub: 'Tortilla de maiz / cebolla / cilantro', price: '$85', img: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=900&q=80' },
      { id: 'sope-carnitas', n: '03', name: 'Sope de carnitas', sub: 'Frijol / crema / salsa verde', price: '$120', img: 'https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=900&q=80' },
      { id: 'mole-pollo', n: '04', name: 'Mole negro con pollo', sub: 'Ajonjoli / arroz / tortilla', price: '$290', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80' },
      { id: 'arrachera-brasa', n: '05', name: 'Arrachera a la brasa', sub: 'Nopal / cebolla / limon', price: '$345', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=900&q=80' },
      { id: 'elote-asado', n: '06', name: 'Elote asado', sub: 'Mayo / chile / queso', price: '$110', img: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=900&q=80' },
      { id: 'flan-cajeta', n: '07', name: 'Flan de cajeta', sub: 'Leche / vainilla / caramelo', price: '$95', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80' },
    ],
    galleryImages: [
      { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80', cap: 'Comedor con barra viva', span: 'md:col-span-7 aspect-[16/10]' },
      { src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1000&q=80', cap: 'Mesa larga y servicio', span: 'md:col-span-5 aspect-[4/5]' },
      { src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=1400&q=80', cap: 'Cocina y fuego', span: 'md:col-span-5 aspect-[4/5]' },
      { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=80', cap: 'Noche de sala', span: 'md:col-span-7 aspect-[16/10]' },
    ],
  },
}

export function getMarketContent(market: TenantMarket) {
  return CONTENT[market]
}

export function getTenantMarqueeItems(tenant: Tenant) {
  const content = getMarketContent(tenant.market)
  return [
    `${tenant.name} - ${tenant.cuisine}`,
    `${tenant.city} / ${tenant.area}`,
    tenant.established,
    ...content.marqueeItems,
  ]
}
