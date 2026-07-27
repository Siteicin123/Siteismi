import prisma from '@/lib/prisma';
import { saveProduct } from '../actions';
import Link from 'next/link';

export default async function AdminProductEdit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === 'new';
  
  let product = null;
  if (!isNew) {
    product = await prisma.product.findUnique({ where: { id } });
  }

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{isNew ? 'Yeni Ürün Ekle' : 'Ürünü Düzenle'}</h1>
        <Link href="/admin/products" className="text-sm text-gray-500 hover:text-gray-900">
          Geri Dön
        </Link>
      </div>

      <div className="bg-white shadow sm:rounded-md border border-gray-100 p-6 md:p-8">
        <form action={saveProduct} className="space-y-6">
          <input type="hidden" name="id" value={isNew ? 'new' : product?.id} />
          
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Ürün Adı</label>
            <div className="mt-1">
              <input type="text" name="name" id="name" defaultValue={product?.name} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Ürün Açıklaması</label>
            <div className="mt-1">
              <textarea name="description" id="description" rows={4} defaultValue={product?.description} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">Fiyat (TL)</label>
              <div className="mt-1">
                <input type="number" step="0.01" name="price" id="price" defaultValue={product?.price} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="image" className="block text-sm font-medium text-gray-700">Görsel URL</label>
              <div className="mt-1">
                <input type="url" name="image" id="image" defaultValue={product?.image} required placeholder="https://..." className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-gray-900 text-white px-6 py-3 text-sm font-medium rounded hover:bg-gray-800 transition">
              Ürünü Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
