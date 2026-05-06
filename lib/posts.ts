import type { TenantMarket } from '@/lib/tenant'

export type Post = {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: number
  category: string
  author: string
  cover: string
}

const POSTS_BY_MARKET: Record<TenantMarket, Post[]> = {
  co: [
    {
      slug: 'jueves-de-arepa-y-aguardiente',
      title: 'Jueves de arepa, brasa y aguardiente',
      excerpt: 'Abrimos una mesa para compartir: arepas al carbon, empanadas, posta y aguardiente servido sin prisa.',
      date: '2026-05-07',
      readTime: 2,
      category: 'Agenda',
      author: 'Equipo de sala',
      cover: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&q=80',
      content: `<p>La noche empieza con arepa caliente y mantequilla, sigue con empanadas al centro y termina donde suelen terminar las buenas cenas: con una copa, una mesa larga y sobremesa.</p><p>No es una cata seria ni una cena de mantel blanco. Es una excusa para probar, repetir y pedir algo mas para compartir.</p><h2>Que se sirve</h2><p>Habra arepa de choclo, empanadas de ajiaco, posta cartagenera, aborrajado y aguardiente frio para acompanar la cena.</p>`,
    },
    {
      slug: 'aji-de-la-casa',
      title: 'El aji de casa que se acaba primero',
      excerpt: 'Cilantro, cebolla, vinagre, picante y paciencia. El aji de la casa ya tiene clientes que lo piden antes de mirar la carta.',
      date: '2026-05-12',
      readTime: 3,
      category: 'Cocina',
      author: 'Equipo de cocina',
      cover: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&q=80',
      content: `<p>Un buen aji tiene que levantar la mesa sin tapar el plato. Tiene acidez, hierba, un punto de picante y ese golpe que hace pedir otra empanada.</p><p>Lo servimos con arepas, empanadas, yuca y hasta con la sobrebarriga. Hay quien pide extra antes de que llegue el primer plato.</p><h2>Hecho para compartir</h2><p>No buscamos esconderlo. Va a la mesa, se queda ahi y cada quien decide cuanto fuego quiere.</p>`,
    },
    {
      slug: 'domingo-de-ajiaco-y-sobremesa',
      title: 'Domingo de ajiaco y sobremesa',
      excerpt: 'Ajiaco corto, arroz con coco, tres leches de cafe y una comida que no pide prisa.',
      date: '2026-05-17',
      readTime: 2,
      category: 'Domingo',
      author: 'Equipo de sala',
      cover: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1600&q=80',
      content: `<p>El domingo no pide prisa. Por eso bajamos el ritmo: comida al centro, servicio relajado y una carta corta que sabe a sobremesa.</p><p>Hay ajiaco, arroz con coco, brasa suave, arepas calientes y tres leches de cafe.</p><h2>Reserva con calma</h2><p>Recomendamos venir temprano, pedir al centro y dejar espacio para postre. El domingo se entiende mejor sin agenda.</p>`,
    },
  ],
  esp: [
    {
      slug: 'jueves-de-vino-y-croqueta',
      title: 'Jueves de vino, croqueta y barra larga',
      excerpt: 'Una noche de picoteo serio: croquetas, tortilla melosa y copas servidas sin ruido.',
      date: '2026-05-08',
      readTime: 2,
      category: 'Agenda',
      author: 'Equipo de sala',
      cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
      content: `<p>La idea es sencilla: barra encendida, platos cortos y una sala que gana temperatura a medida que llegan las mesas.</p><p>Hay croqueta, tortilla, gilda y una carta de vinos pensada para no complicar la cena.</p><h2>Plan de noche</h2><p>Entrar, pedir algo para compartir y dejar sitio para un arroz o una carne al final.</p>`,
    },
    {
      slug: 'la-tortilla-que-sale-melosa',
      title: 'La tortilla que sale melosa cada noche',
      excerpt: 'Patata, cebolla suave, fuego controlado y una salida que siempre pide pan al lado.',
      date: '2026-05-13',
      readTime: 3,
      category: 'Cocina',
      author: 'Equipo de cocina',
      cover: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=1600&q=80',
      content: `<p>No hace falta inventar mucho cuando el punto esta bien hecho. La tortilla sale con centro vivo, borde justo y una textura que aguanta sala.</p><p>La pedimos para compartir, pero casi siempre acaba convertida en plato propio.</p><h2>Lo que importa</h2><p>Buena patata, calor medido y cero prisa antes de cortarla.</p>`,
    },
    {
      slug: 'domingo-de-arroz-y-sobremesa',
      title: 'Domingo de arroz y sobremesa',
      excerpt: 'Arroz seco, flan de cafe y una comida larga que pide sobremesa sin mirar el reloj.',
      date: '2026-05-18',
      readTime: 2,
      category: 'Domingo',
      author: 'Equipo de sala',
      cover: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1600&q=80',
      content: `<p>El domingo se mueve mas lento. Por eso la sala baja el ritmo y la carta prioriza arroz, brasas y postres de cuchara.</p><p>La idea no es llenar la mesa de cosas, sino elegir bien y quedarse el tiempo justo de mas.</p><h2>Sin apuro</h2><p>Venir temprano ayuda, pero quedarse despues es parte del plan.</p>`,
    },
  ],
  mxn: [
    {
      slug: 'noche-de-taco-y-mezcal',
      title: 'Noche de taco, plancha y mezcal',
      excerpt: 'Comal encendido, tacos al centro y una barra corta de mezcales para alargar la mesa.',
      date: '2026-05-09',
      readTime: 2,
      category: 'Agenda',
      author: 'Equipo de sala',
      cover: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1600&q=80',
      content: `<p>La noche arranca con guacamole, sigue con tacos de suadero y acaba con una ronda tranquila de mezcal.</p><p>Es una cena pensada para pedir varias cosas, compartirlas y volver a pedir lo que mejor salga del comal.</p><h2>Lo que cae a la mesa</h2><p>Tortilla recien hecha, salsa verde, cebolla encurtida y un postre corto para cerrar.</p>`,
    },
    {
      slug: 'salsa-verde-de-la-casa',
      title: 'La salsa verde que se pide dos veces',
      excerpt: 'Tomatillo, serrano, cebolla y un picante limpio que sube cualquier taco o sope.',
      date: '2026-05-14',
      readTime: 3,
      category: 'Cocina',
      author: 'Equipo de cocina',
      cover: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=1600&q=80',
      content: `<p>La salsa no acompaña: manda. Por eso la hacemos con acidez, calor y textura suficiente para que no se pierda en el plato.</p><p>Va con taco, con elote y hasta con cuchara si la mesa se anima.</p><h2>Fuego medido</h2><p>Picante claro, sabor largo y cero maquillaje.</p>`,
    },
    {
      slug: 'domingo-de-mole-y-cajeta',
      title: 'Domingo de mole y cajeta',
      excerpt: 'Mole negro, tortillas al momento y flan de cajeta para cerrar despacio.',
      date: '2026-05-19',
      readTime: 2,
      category: 'Domingo',
      author: 'Equipo de sala',
      cover: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80',
      content: `<p>El domingo pide mesa completa, salsa al centro y platos que no necesitan explicarse demasiado.</p><p>Hay mole, maiz, algo dulce al final y servicio sereno para dejar que la comida haga el resto.</p><h2>Mesa larga</h2><p>Ven con hambre, pide al centro y deja hueco para el postre.</p>`,
    },
  ],
}

export function getPost(slug: string, market: TenantMarket) {
  return POSTS_BY_MARKET[market].find((p) => p.slug === slug) ?? null
}

export function getAllPosts(market: TenantMarket) {
  return POSTS_BY_MARKET[market]
}

export function formatDate(iso: string, locale: string) {
  return new Date(iso).toLocaleDateString(locale.replace('_', '-'), {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
