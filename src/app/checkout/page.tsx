import Link from 'next/link';

export default function CheckoutPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen pt-12 pb-24 font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <form action={async (formData) => {
          'use server'
          const { createOrder } = await import('./actions')
          await createOrder(formData)
        }} className="flex flex-col lg:flex-row gap-12">
          
          {/* Left Column - Forms */}
          <div className="flex-1 space-y-8">
            <h1 className="font-serif text-3xl text-gray-900 mb-8">Ödeme ve Teslimat</h1>
            
            {/* Contact Info */}
            <section className="bg-white p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">İletişim Bilgileri</h2>
              <input type="email" name="email" required placeholder="E-posta" className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition" />
            </section>

            {/* Shipping Info */}
            <section className="bg-white p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Teslimat Adresi</h2>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input type="text" name="firstName" required placeholder="Ad" className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition" />
                <input type="text" name="lastName" required placeholder="Soyad" className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition" />
              </div>
              <input type="text" name="address" required placeholder="Adres" className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition mb-4" />
              <div className="grid grid-cols-2 gap-4">
                <input type="text" name="district" required placeholder="İlçe" className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition" />
                <input type="text" name="city" required placeholder="İl" className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition" />
              </div>
            </section>

            {/* Payment Method */}
            <section className="bg-white p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Ödeme Yöntemi</h2>
              <div className="border border-gray-300 p-4 mb-4 bg-gray-50 text-gray-500 text-sm">
                Iyzico entegrasyonu (Test Modu) bu alana yerleştirilecektir.
              </div>
              <button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white font-sans font-semibold py-4 uppercase tracking-widest text-sm transition duration-300">
                Siparişi Tamamla
              </button>
            </section>

          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-gray-100 p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-gray-900 mb-6 border-b border-gray-200 pb-4">Sipariş Özeti</h2>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-16 bg-gray-200 relative overflow-hidden">
                    {/* Placeholder image representation */}
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">IMG</div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm text-gray-900 font-semibold">Classic Foto Kitap</p>
                    <p className="text-xs text-gray-500">Adet: 1</p>
                  </div>
                </div>
                <p className="text-sm text-gray-900">899.90 TL</p>
              </div>

              <div className="border-t border-gray-200 pt-4 mt-6 space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Ara Toplam</span>
                  <span>899.90 TL</span>
                </div>
                <div className="flex justify-between">
                  <span>Kargo</span>
                  <span>Ücretsiz</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 mt-4 flex justify-between font-semibold text-lg text-gray-900">
                <span>Toplam</span>
                <span>899.90 TL</span>
              </div>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
