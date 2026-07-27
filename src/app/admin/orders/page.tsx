import prisma from '@/lib/prisma';

export default async function AdminOrders() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Siparişler</h1>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-100">
        <ul className="divide-y divide-gray-200">
          {orders.map((order) => (
            <li key={order.id}>
              <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="mb-4 sm:mb-0">
                  <p className="text-sm font-medium text-primary">Sipariş #{order.orderNumber}</p>
                  <p className="mt-1 flex items-center text-sm text-gray-500">
                    Müşteri: {order.customerName} ({order.customerEmail})
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    Tutar: {order.totalAmount.toFixed(2)} TL
                  </p>
                </div>
                <div className="flex flex-col items-start sm:items-end space-y-2">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' : 
                    order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-800' : 
                    'bg-green-100 text-green-800'
                  }`}>
                    {order.status === 'PENDING' ? 'Bekliyor' : order.status === 'SHIPPED' ? 'Kargoya Verildi' : order.status}
                  </span>
                  
                  {order.trackingNumber ? (
                    <span className="text-xs text-gray-500">Takip Kodu: {order.trackingNumber}</span>
                  ) : (
                    <form action={async (formData) => {
                      'use server'
                      const { updateTracking } = await import('./actions')
                      await updateTracking(formData)
                    }} className="flex items-center space-x-2">
                      <input type="hidden" name="id" value={order.id} />
                      <input type="text" name="trackingNumber" placeholder="Kargo Takip No" required className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-primary" />
                      <button type="submit" className="text-xs bg-primary text-white px-2 py-1 rounded hover:bg-primary/90">Kaydet</button>
                    </form>
                  )}
                </div>
              </div>
            </li>
          ))}
          {orders.length === 0 && (
            <li className="px-4 py-8 text-center text-gray-500 text-sm">
              Henüz hiç sipariş bulunmuyor.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
