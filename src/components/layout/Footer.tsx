import Link from 'next/link';
import prisma from '@/lib/prisma';

export default async function Footer() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 1 } });
  const menuItems = await prisma.menuItem.findMany({ orderBy: { order: 'asc' } });
  
  const pagesMenu = menuItems.filter(m => m.position === 'FOOTER_PAGES');
  const policiesMenu = menuItems.filter(m => m.position === 'FOOTER_POLICIES');

  return (
    <footer className="bg-white border-t border-gray-200 mt-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-serif text-2xl tracking-wide text-gray-900 mb-4">{settings?.siteName || 'The Lumaria'}</h3>
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
              {settings?.footerDescription || 'Özel anılarınızı nesiller boyu saklayabileceğiniz yüksek kaliteli, el işçiliği foto kitaplar ve albümler üretiyoruz.'}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 tracking-wider uppercase text-xs mb-4">Sayfalar</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {pagesMenu.map(item => (
                <li key={item.id}><Link href={item.url} className="hover:text-gray-900 transition">{item.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 tracking-wider uppercase text-xs mb-4">Politikalar</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {policiesMenu.map(item => (
                <li key={item.id}><Link href={item.url} className="hover:text-gray-900 transition">{item.title}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} The Lumaria. Tüm hakları saklıdır.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <select className="bg-transparent border border-gray-200 text-gray-500 rounded py-1 px-2 focus:outline-none">
              <option>Türkiye (TRY ₺)</option>
              <option>Kıbrıs (TRY ₺)</option>
            </select>
            <select className="bg-transparent border border-gray-200 text-gray-500 rounded py-1 px-2 focus:outline-none">
              <option>Türkçe</option>
              <option>English</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
