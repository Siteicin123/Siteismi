import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';

export default async function TrackingPage({ searchParams }: { searchParams: Promise<{ orderNumber?: string }> }) {
  const { orderNumber } = await searchParams;
  
  let order = null;
  if (orderNumber) {
    order = await prisma.order.findUnique({
      where: { orderNumber }
    });
  }

  async function searchOrder(formData: FormData) {
    'use server'
    const q = formData.get('orderNumber') as string;
    if (q) {
      redirect(`/kargo-takibi?orderNumber=${q.replace('#', '')}`);
    }
  }

  return (
    <div className="bg-[#FAFAFA] min-h-screen pt-12 pb-24 font-sans">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100 text-center">
          <h1 className="font-serif text-3xl text-gray-900 mb-4">Kargo Takibi</h1>
          <p className="text-gray-500 mb-8 text-sm leading-relaxed">
            Siparişinizin durumunu öğrenmek için lütfen aşağıya sipariş numaranızı giriniz.
          </p>

          <form action={searchOrder} className="space-y-6">
            <div className="text-left">
              <label htmlFor="orderNumber" className="block text-xs font-semibold text-gray-700 uppercase tracking-widest mb-2">Sipariş Numarası</label>
              <input 
                type="text" 
                name="orderNumber"
                id="orderNumber" 
                defaultValue={orderNumber}
                placeholder="Örn: LUM123456"
                required
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition"
              />
            </div>
            
            <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-sans font-semibold py-4 uppercase tracking-widest text-sm transition duration-300">
              Sorgula
            </button>
          </form>
          
          {orderNumber && !order && (
            <div className="mt-8 p-4 bg-red-50 text-red-600 text-sm border border-red-200">
              Sipariş bulunamadı. Lütfen sipariş numaranızı kontrol edip tekrar deneyin.
            </div>
          )}

          {order && (
            <div className="mt-12 text-left border-t border-gray-100 pt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Sipariş Detayı: #{order.orderNumber}</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <p><strong className="text-gray-900">Durum:</strong> {order.status === 'PENDING' ? 'Hazırlanıyor' : order.status === 'SHIPPED' ? 'Kargoya Verildi' : order.status}</p>
                <p><strong className="text-gray-900">Tutar:</strong> {order.totalAmount.toLocaleString('tr-TR')} TL</p>
                
                {order.trackingNumber && (
                  <div className="mt-6 p-4 bg-gray-50 border border-gray-200">
                    <p className="font-semibold text-gray-900 mb-1">Kargo Takip Numaranız:</p>
                    <p className="text-lg text-primary tracking-wider">{order.trackingNumber}</p>
                  </div>
                )}
              </div>
            </div>
          )}
          
          <p className="mt-8 text-xs text-gray-400 italic">
            * Kargo takip numaranız siparişiniz kargoya verildikten sonra sisteme girilecektir.
          </p>
        </div>

      </div>
    </div>
  );
}
