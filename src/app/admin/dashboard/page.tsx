import prisma from '@/lib/prisma';
import Link from 'next/link';

export default async function AdminDashboard() {
  const productCount = await prisma.product.count();
  const orderCount = await prisma.order.count();
  
  // Dummy logic for revenue for now
  const totalRevenue = 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 font-sans">Yönetim Özeti</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Stat Card 1 */}
        <div className="bg-white overflow-hidden shadow rounded-lg border border-gray-100">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate font-sans">Toplam Ürün</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{productCount}</dd>
          </div>
          <div className="bg-gray-50 px-4 py-4 sm:px-6">
            <Link href="/admin/products" className="text-sm font-medium text-primary hover:text-primary/80">Ürünleri Yönet</Link>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div className="bg-white overflow-hidden shadow rounded-lg border border-gray-100">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate font-sans">Toplam Sipariş</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{orderCount}</dd>
          </div>
          <div className="bg-gray-50 px-4 py-4 sm:px-6">
            <Link href="/admin/orders" className="text-sm font-medium text-primary hover:text-primary/80">Siparişleri Yönet</Link>
          </div>
        </div>

        {/* Stat Card 3 */}
        <div className="bg-white overflow-hidden shadow rounded-lg border border-gray-100">
          <div className="px-4 py-5 sm:p-6">
            <dt className="text-sm font-medium text-gray-500 truncate font-sans">Toplam Gelir</dt>
            <dd className="mt-1 text-3xl font-semibold text-gray-900">{totalRevenue.toFixed(2)} TL</dd>
          </div>
          <div className="bg-gray-50 px-4 py-4 sm:px-6">
            <span className="text-sm font-medium text-gray-400">Tüm zamanlar</span>
          </div>
        </div>

      </div>
    </div>
  );
}
