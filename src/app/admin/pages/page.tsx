import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function AdminPages() {
  const pages = await prisma.page.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Sayfa Yönetimi</h1>
        <Link href="/admin/pages/new" className="bg-gray-900 text-white px-4 py-2 text-sm rounded hover:bg-gray-800 transition">
          + Yeni Sayfa Ekle
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-100">
        <ul className="divide-y divide-gray-200">
          {pages.map((page) => (
            <li key={page.id}>
              <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-primary">{page.title}</p>
                  <p className="text-xs text-gray-500 mt-1">Yol: /{page.slug}</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Link href={`/admin/pages/${page.id}`} className="text-sm text-gray-400 hover:text-gray-900">Düzenle</Link>
                  <form action={async () => {
                    'use server'
                    const { deletePage } = await import('./actions')
                    const fd = new FormData()
                    fd.append('id', page.id)
                    await deletePage(fd)
                  }}>
                    <button type="submit" className="text-sm text-red-400 hover:text-red-900">Sil</button>
                  </form>
                  <Link href={`/${page.slug}`} target="_blank" className="text-sm text-blue-500 hover:text-blue-700">Görüntüle</Link>
                </div>
              </div>
            </li>
          ))}
          {pages.length === 0 && (
            <li className="px-4 py-8 text-center text-gray-500 text-sm">
              Henüz hiç sayfa eklenmemiş.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
