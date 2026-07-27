import Image from 'next/image';
import Link from 'next/link';
import prisma from '@/lib/prisma';

export default async function AramaPage() {
  const products = await prisma.product.findMany();
  
  return (
    <div className="bg-white min-h-screen pt-12 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="font-serif text-3xl md:text-4xl text-gray-900 mb-8">Arama Yapın</h1>
          <div className="max-w-2xl mx-auto flex border border-gray-300 rounded overflow-hidden">
            <input 
              type="text" 
              placeholder="Ürün ara..."
              className="flex-1 px-4 py-3 focus:outline-none"
            />
            <button className="bg-primary text-white px-8 font-semibold uppercase tracking-widest text-sm hover:bg-primary/90 transition">
              Ara
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <Link key={product.id} href={`/product/${product.slug}`} className="group cursor-pointer">
              <div className="relative aspect-[3/4] bg-gray-100 mb-4 overflow-hidden">
                <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="text-center">
                <p className="font-sans text-xs text-gray-400 uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="font-serif text-lg text-gray-900 mb-2">{product.name}</h3>
                <p className="font-sans text-gray-600">{product.price.toFixed(2)} TL</p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
