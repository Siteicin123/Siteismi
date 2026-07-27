import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function AdminMenus() {
  const menuItems = await prisma.menuItem.findMany({
    orderBy: [{ position: 'asc' }, { order: 'asc' }]
  });

  const headerMenu = menuItems.filter(m => m.position === 'HEADER');
  const footerPages = menuItems.filter(m => m.position === 'FOOTER_PAGES');
  const footerPolicies = menuItems.filter(m => m.position === 'FOOTER_POLICIES');

  const renderMenuSection = (title: string, items: typeof menuItems) => (
    <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-100 mb-8">
      <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center">
        <h3 className="text-lg leading-6 font-medium text-gray-900">{title}</h3>
        <Link href={`/admin/menus/new?position=${items.length > 0 ? items[0].position : 'HEADER'}`} className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded hover:bg-gray-200 transition">
          + Link Ekle
        </Link>
      </div>
      <ul className="divide-y divide-gray-200">
        {items.map((item) => (
          <li key={item.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-primary">{item.title}</p>
              <p className="text-xs text-gray-500 mt-1">Yönlendirme: {item.url} • Sıra: {item.order}</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link href={`/admin/menus/${item.id}`} className="text-sm text-gray-400 hover:text-gray-900">Düzenle</Link>
              <form action={async () => {
                'use server'
                const { deleteMenu } = await import('./actions')
                const fd = new FormData()
                fd.append('id', item.id)
                await deleteMenu(fd)
              }}>
                <button type="submit" className="text-sm text-red-400 hover:text-red-900">Sil</button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Menü Yönetimi</h1>
      </div>

      {renderMenuSection('Üst Menü (Header)', headerMenu)}
      {renderMenuSection('Alt Menü - Sayfalar (Footer)', footerPages)}
      {renderMenuSection('Alt Menü - Politikalar (Footer)', footerPolicies)}

    </div>
  );
}
