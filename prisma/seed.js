const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  const products = [
    {
      name: "Classic Foto Kitap",
      slug: "classic-foto-kitap",
      price: 899.90,
      category: "Foto Kitap",
      image: "/products/placeholder.jpg",
      hoverImage: "/products/placeholder.jpg",
      description: "Anılarınızı ölümsüzleştiren, birinci sınıf kağıda basılmış klasik foto kitap tasarımı. Sert kapak ve uzun ömürlü ciltleme."
    },
    {
      name: "Lustica Özel Seri",
      slug: "lustica-ozel-seri",
      price: 1249.90,
      category: "Lustica",
      image: "/products/placeholder.jpg",
      hoverImage: "/products/placeholder.jpg",
      description: "Şıklığı ve lüksü bir araya getiren Lustica serisi. Deri detaylı kapak ve altın varak işlemeler."
    },
    {
      name: "Minimalist Albüm",
      slug: "minimalist-album",
      price: 649.90,
      category: "Foto Kitap",
      image: "/products/placeholder.jpg",
      hoverImage: "/products/placeholder.jpg",
      description: "Sade ve şık tasarımıyla fotoğraflarınızı ön plana çıkaran minimalist albüm."
    },
    {
      name: "Düğün Koleksiyonu",
      slug: "dugun-koleksiyonu",
      price: 1899.90,
      category: "Özel Günler",
      image: "/products/placeholder.jpg",
      hoverImage: "/products/placeholder.jpg",
      description: "En özel gününüzü geleceğe taşıyacak, özel kutusunda teslim edilen premium düğün albümü."
    }
  ]

  console.log(`Start seeding ...`)
  for (const p of products) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: p,
    })
    console.log(`Created product with id: ${product.id}`)
  }
  console.log(`Seeding finished.`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
