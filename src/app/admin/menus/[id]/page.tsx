import prisma from '@/lib/prisma';
import { saveMenu } from '../actions';
import Link from 'next/link';

export default async function AdminMenuEdit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === 'new';
  
  let menu = null;
  if (!isNew) {
    menu = await prisma.menuItem.findUnique({ where: { id } });
  }

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{isNew ? 'Yeni Link Ekle' : 'Linki Düzenle'}</h1>
        <Link href="/admin/menus" className="text-sm text-gray-500 hover:text-gray-900">
          Geri Dön
        </Link>
      </div>

      <div className="bg-white shadow sm:rounded-md border border-gray-100 p-6 md:p-8 max-w-2xl">
        <form action={saveMenu} className="space-y-6">
          <input type="hidden" name="id" value={isNew ? 'new' : menu?.id} />
          
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Bağlantı Metni (Title)</label>
            <div className="mt-1">
              <input type="text" name="title" id="title" defaultValue={menu?.title} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <p className="mt-1 text-xs text-gray-400">Menüde görünecek olan yazı. (Örn: Hakkımızda)</p>
          </div>

          <div>
            <label htmlFor="url" className="block text-sm font-medium text-gray-700">Yönlendirme Linki (URL)</label>
            <div className="mt-1">
              <input type="text" name="url" id="url" defaultValue={menu?.url} required placeholder="/hakkimizda" className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>

          <div>
            <label htmlFor="position" className="block text-sm font-medium text-gray-700">Menü Konumu</label>
            <div className="mt-1">
              <select name="position" id="position" defaultValue={menu?.position || "HEADER"} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm">
                <option value="HEADER">Üst Menü (Header)</option>
                <option value="FOOTER_PAGES">Alt Menü - Sayfalar (Footer)</option>
                <option value="FOOTER_POLICIES">Alt Menü - Politikalar (Footer)</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="order" className="block text-sm font-medium text-gray-700">Sıralama</label>
            <div className="mt-1">
              <input type="number" name="order" id="order" defaultValue={menu?.order || 0} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <p className="mt-1 text-xs text-gray-400">Menülerin soldan sağa/yukarıdan aşağıya sıralaması (0 en başa geçer).</p>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-gray-900 text-white px-6 py-3 text-sm font-medium rounded hover:bg-gray-800 transition">
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
