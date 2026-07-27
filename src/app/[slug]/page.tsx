import prisma from '@/lib/prisma';
import { notFound } from 'next/navigation';

export default async function DynamicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Do not catch existing hardcoded routes just in case
  const reservedSlugs = ['iletisim', 'kargo-takibi', 'admin', 'sepet', 'product', 'collections', 'arama', 'odeme'];
  if (reservedSlugs.includes(slug)) {
    return notFound();
  }

  const page = await prisma.page.findUnique({
    where: { slug }
  });

  if (!page) {
    notFound();
  }

  return (
    <div className="bg-white min-h-[60vh] py-16 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-serif text-gray-900 mb-8 text-center">{page.title}</h1>
        <div className="prose prose-sm sm:prose text-gray-600 max-w-none">
          {page.content.split('\n').map((paragraph, idx) => (
            <p key={idx} className="mb-4">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
