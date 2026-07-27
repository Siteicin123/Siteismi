import prisma from '@/lib/prisma';
import Image from 'next/image';
import Link from 'next/link';

export default async function AdminProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Ürünler</h1>
        <Link href="/admin/products/new" className="bg-gray-900 text-white px-4 py-2 text-sm rounded hover:bg-gray-800 transition">
          + Yeni Ürün Ekle
        </Link>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-100">
        <ul className="divide-y divide-gray-200">
          {products.map((product) => (
            <li key={product.id}>
              <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 flex items-center justify-between">
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12 bg-gray-100 rounded relative overflow-hidden">
                    <Image src={product.image || 'https://images.unsplash.com/photo-1544377193-33dce4d95d0c?auto=format&fit=crop&q=80&w=200'} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-primary">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.price.toLocaleString('tr-TR')} TL</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Link href={`/admin/products/${product.id}`} className="text-sm text-gray-400 hover:text-gray-900">Düzenle</Link>
                  <form action={async () => {
                    'use server'
                    const { deleteProduct } = await import('./actions')
                    const fd = new FormData()
                    fd.append('id', product.id)
                    await deleteProduct(fd)
                  }}>
                    <button type="submit" className="text-sm text-red-400 hover:text-red-900">Sil</button>
                  </form>
                </div>
              </div>
            </li>
          ))}
          {products.length === 0 && (
            <li className="px-4 py-8 text-center text-gray-500 text-sm">
              Henüz hiç ürün eklenmemiş.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
