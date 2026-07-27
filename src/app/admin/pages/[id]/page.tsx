import prisma from '@/lib/prisma';
import { savePage } from '../actions';
import Link from 'next/link';

export default async function AdminPageEdit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === 'new';
  
  let page = null;
  if (!isNew) {
    page = await prisma.page.findUnique({ where: { id } });
  }

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{isNew ? 'Yeni Sayfa Ekle' : 'Sayfayı Düzenle'}</h1>
        <Link href="/admin/pages" className="text-sm text-gray-500 hover:text-gray-900">
          Geri Dön
        </Link>
      </div>

      <div className="bg-white shadow sm:rounded-md border border-gray-100 p-6 md:p-8">
        <form action={savePage} className="space-y-6">
          <input type="hidden" name="id" value={isNew ? 'new' : page?.id} />
          
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Sayfa Başlığı</label>
            <div className="mt-1">
              <input type="text" name="title" id="title" defaultValue={page?.title} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>

          <div>
            <label htmlFor="slug" className="block text-sm font-medium text-gray-700">URL Yolu (Slug)</label>
            <div className="mt-1">
              <input type="text" name="slug" id="slug" defaultValue={page?.slug} placeholder="orn: hakkimizda" required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
            <p className="mt-1 text-xs text-gray-400">Boşluksuz ve Türkçe karakter olmadan yazın. Örn: "kullanim-kosullari"</p>
          </div>

          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700">Sayfa İçeriği</label>
            <div className="mt-1">
              <textarea name="content" id="content" rows={10} defaultValue={page?.content} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-gray-900 text-white px-6 py-3 text-sm font-medium rounded hover:bg-gray-800 transition">
              Sayfayı Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
