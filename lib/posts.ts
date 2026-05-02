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

export const POSTS: Post[] = [
  {
    slug: 'jueves-de-arepa-y-aguardiente',
    title: 'Jueves de arepa, brasa y aguardiente',
    excerpt:
      'Abrimos una mesa para compartir: arepas al carbon, empanadas, posta y aguardiente servido sin prisa.',
    date: '2026-05-07',
    readTime: 2,
    category: 'Agenda',
    author: 'Casa Arepa',
    cover: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&q=80',
    content: `
      <p>La noche empieza con arepa caliente y mantequilla, sigue con empanadas al centro y termina donde suelen terminar las buenas cenas: con una copa, una mesa larga y sobremesa.</p>
      <p>No es una cata seria ni una cena de mantel blanco. Es una excusa para probar, repetir y pedir algo mas para compartir.</p>
      <h2>Que se sirve</h2>
      <p>Habra arepa de choclo, empanadas de ajiaco, posta cartagenera, aborrajado y aguardiente frio para acompanar la cena.</p>
    `,
  },
  {
    slug: 'aji-de-la-casa',
    title: 'El aji de casa que se acaba primero',
    excerpt:
      'Cilantro, cebolla, vinagre, picante y paciencia. El aji de la casa ya tiene clientes que lo piden antes de mirar la carta.',
    date: '2026-05-12',
    readTime: 3,
    category: 'Cocina',
    author: 'Equipo de cocina',
    cover: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1600&q=80',
    content: `
      <p>Un buen aji tiene que levantar la mesa sin tapar el plato. Tiene acidez, hierba, un punto de picante y ese golpe que hace pedir otra empanada.</p>
      <p>Lo servimos con arepas, empanadas, yuca y hasta con la sobrebarriga. Hay quien pide extra antes de que llegue el primer plato.</p>
      <h2>Hecho para compartir</h2>
      <p>No buscamos esconderlo. Va a la mesa, se queda ahi y cada quien decide cuanto fuego quiere.</p>
    `,
  },
  {
    slug: 'domingo-de-ajiaco-y-sobremesa',
    title: 'Domingo de ajiaco y sobremesa',
    excerpt:
      'Ajiaco corto, arroz con coco, tres leches de cafe y una comida que no pide prisa.',
    date: '2026-05-17',
    readTime: 2,
    category: 'Domingo',
    author: 'Casa Arepa',
    cover: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1600&q=80',
    content: `
      <p>El domingo no pide prisa. Por eso bajamos el ritmo: comida al centro, servicio relajado y una carta corta que sabe a sobremesa.</p>
      <p>Hay ajiaco, arroz con coco, brasa suave, arepas calientes y tres leches de cafe.</p>
      <h2>Reserva con calma</h2>
      <p>Recomendamos venir temprano, pedir al centro y dejar espacio para postre. El domingo se entiende mejor sin agenda.</p>
    `,
  },
]

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug) ?? null
}

export function getAllPosts() {
  return POSTS
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
