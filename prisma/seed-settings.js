const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      siteName: "The Lumaria",
      heroTitle: "Anılarınızı Sanata Dönüştürün",
      heroSubtitle: "En özel anlarınızı, yüksek kaliteli malzemeler ve el işçiliğiyle hazırlanmış birinci sınıf foto kitaplarda ölümsüzleştirin.",
      footerDescription: "Özel anılarınızı nesiller boyu saklayabileceğiniz yüksek kaliteli, el işçiliği foto kitaplar ve albümler üretiyoruz."
    }
  });
  console.log("SiteSettings seeded");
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
