import Image from 'next/image';
import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="bg-white min-h-screen pt-12 pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="font-serif text-3xl md:text-4xl text-gray-900 mb-12 text-center">Sepetiniz</h1>

        <div className="border-t border-gray-200 pt-8">
          
          {/* Mock Cart Item */}
          <div className="flex items-center justify-between py-6 border-b border-gray-100">
            <div className="flex items-center space-x-6">
              <div className="relative w-24 h-32 bg-gray-100">
                <Image src="/products/placeholder.jpg" alt="Foto Kitap" fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-serif text-lg text-gray-900">Classic Foto Kitap</h3>
                <p className="text-gray-500 text-sm mt-1">Standart Boy</p>
                <button className="text-gray-400 text-xs mt-3 underline hover:text-gray-600 transition">Kaldır</button>
              </div>
            </div>
            
            <div className="flex items-center space-x-8">
              <div className="flex items-center border border-gray-300">
                <button className="px-3 py-1 text-gray-500 hover:text-gray-900 transition">-</button>
                <span className="px-3 py-1 text-gray-900 text-sm">1</span>
                <button className="px-3 py-1 text-gray-500 hover:text-gray-900 transition">+</button>
              </div>
              <p className="font-sans text-gray-900 w-24 text-right">899.90 TL</p>
            </div>
          </div>

        </div>

        <div className="mt-12 flex flex-col items-end">
          <div className="w-full md:w-1/2 flex justify-between items-center mb-4">
            <span className="text-gray-600 uppercase tracking-widest text-sm">Alt Toplam</span>
            <span className="font-sans text-xl text-gray-900">899.90 TL</span>
          </div>
          <p className="text-gray-500 text-sm mb-8 text-right italic">Kargo ücreti ve vergiler ödeme adımında hesaplanır.</p>
          
          <button className="w-full md:w-1/2 bg-primary hover:bg-primary/90 text-white font-sans font-semibold py-4 uppercase tracking-widest text-sm transition duration-300 mb-4">
            Ödeme Adımına Geç
          </button>
          <Link href="/collections" className="text-primary hover:text-gray-900 underline text-sm transition">
            Alışverişe Devam Et
          </Link>
        </div>

      </div>
    </div>
  );
}
