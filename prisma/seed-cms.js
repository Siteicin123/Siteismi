const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  console.log("Seeding CMS data...");

  // Delete existing menus for fresh seed
  await prisma.menuItem.deleteMany({});

  // HEADER MENU
  await prisma.menuItem.createMany({
    data: [
      { id: "header-1", title: "Ana Sayfa", url: "/", position: "HEADER", order: 1 },
      { id: "header-2", title: "İletişim", url: "/iletisim", position: "HEADER", order: 2 },
      { id: "header-3", title: "Kargo Takibi", url: "/kargo-takibi", position: "HEADER", order: 3 },
    ]
  });

  // FOOTER PAGES MENU
  await prisma.menuItem.createMany({
    data: [
      { id: "footer-p-1", title: "Ara", url: "/arama", position: "FOOTER_PAGES", order: 1 },
      { id: "footer-p-2", title: "İletişim", url: "/iletisim", position: "FOOTER_PAGES", order: 2 },
      { id: "footer-p-3", title: "Kargo Takibi", url: "/kargo-takibi", position: "FOOTER_PAGES", order: 3 },
    ]
  });

  // FOOTER POLICIES MENU
  await prisma.menuItem.createMany({
    data: [
      { id: "footer-pol-1", title: "Gizlilik Politikası", url: "/gizlilik", position: "FOOTER_POLICIES", order: 1 },
      { id: "footer-pol-2", title: "İade & Değişim Politikası", url: "/iade", position: "FOOTER_POLICIES", order: 2 },
      { id: "footer-pol-3", title: "Kargo & Teslimat Politikası", url: "/kargo-politikasi", position: "FOOTER_POLICIES", order: 3 },
      { id: "footer-pol-4", title: "Kullanım Koşulları", url: "/kullanim-kosullari", position: "FOOTER_POLICIES", order: 4 },
    ]
  });

  // PAGES
  await prisma.page.upsert({
    where: { slug: 'gizlilik' },
    update: {},
    create: {
      slug: 'gizlilik',
      title: 'Gizlilik Politikası',
      content: 'Gizlilik politikamız...'
    }
  });

  await prisma.page.upsert({
    where: { slug: 'iade' },
    update: {},
    create: {
      slug: 'iade',
      title: 'İade ve Değişim Politikası',
      content: 'İade koşullarımız...'
    }
  });

  await prisma.page.upsert({
    where: { slug: 'kargo-politikasi' },
    update: {},
    create: {
      slug: 'kargo-politikasi',
      title: 'Kargo ve Teslimat Politikası',
      content: 'Teslimat politikamız...'
    }
  });

  await prisma.page.upsert({
    where: { slug: 'kullanim-kosullari' },
    update: {},
    create: {
      slug: 'kullanim-kosullari',
      title: 'Kullanım Koşulları',
      content: 'Kullanım koşullarımız...'
    }
  });

  console.log("CMS data seeded");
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
