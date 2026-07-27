import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import prisma from "@/lib/prisma";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export async function generateMetadata() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  
  return {
    title: `${settings?.siteName || 'The Lumaria'} | Kişiye Özel Foto Kitap ve Albümler`,
    description: settings?.footerDescription || "Özel anılarınızı nesiller boyu saklayabileceğiniz yüksek kaliteli, el işçiliği foto kitaplar ve albümler üretiyoruz.",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  const siteName = settings?.siteName || 'The Lumaria';
  const announcementText = settings?.announcementText || 'ŞOK FIRSAT! 2000TL üzeri ücretsiz kargo';

  const menuItems = await prisma.menuItem.findMany({
    orderBy: { order: 'asc' }
  });

  const headerMenu = menuItems.filter(m => m.position === 'HEADER');

  return (
    <html
      lang="tr"
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-gray-800 bg-[#FAFAFA]">
        <Header siteName={siteName} announcementText={announcementText} menu={headerMenu} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
