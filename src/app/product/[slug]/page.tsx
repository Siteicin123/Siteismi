import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import prisma from '@/lib/prisma';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug }
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen pt-12 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex font-sans text-xs text-gray-400 uppercase tracking-widest mb-8 space-x-2">
          <Link href="/" className="hover:text-gray-900">Ana Sayfa</Link>
          <span>/</span>
          <Link href="/collections" className="hover:text-gray-900">Koleksiyonlar</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
          
          {/* Product Image */}
          <div className="w-full md:w-1/2">
            <div className="relative aspect-[3/4] bg-gray-100">
              <Image 
                src={product.image} 
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <p className="font-sans text-sm text-gray-500 uppercase tracking-widest mb-2">{product.category}</p>
            <h1 className="font-serif text-4xl lg:text-5xl text-gray-900 mb-6">{product.name}</h1>
            <p className="font-sans text-2xl text-gray-900 mb-8">{product.price.toFixed(2)} TL</p>
            
            <div className="border-t border-b border-gray-200 py-6 mb-8">
              <p className="font-sans text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            <button className="w-full bg-primary hover:bg-primary/90 text-white font-sans font-semibold py-4 uppercase tracking-widest text-sm transition duration-300">
              Sepete Ekle
            </button>
            
            <div className="mt-8 space-y-4 font-sans text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                <span>2000 TL ve üzeri ücretsiz kargo</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                <span>Güvenli Ödeme</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
