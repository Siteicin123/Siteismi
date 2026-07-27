import Image from "next/image";
import Link from "next/link";
import prisma from "@/lib/prisma";

export default async function Home() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 1 } });

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-bg.png')" }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
            {settings?.heroTitle || "Anılarını Unutulmaz Hale Getir Lumaria ile..."}
          </h1>
          <p className="font-sans text-lg md:text-xl mb-10 text-gray-200 max-w-3xl mx-auto leading-relaxed">
            {settings?.heroSubtitle || "Lumira'nın kişiye özel albümleri, yaşadığın anların duygusunu ve güzelliğini zarif bir tasarımla bir araya getirir. Her sayfa, senin hikâyene özel olarak tasarlanır; böylece sadece bir albüm değil, yıllar boyu saklayacağın bir hatıra olur."}
          </p>
          <Link 
            href="/collections"
            className="inline-block bg-primary hover:bg-primary/90 text-white font-sans font-semibold px-10 py-4 uppercase tracking-widest text-sm transition duration-300"
          >
            KATEGORİLER
          </Link>
        </div>
      </section>

      {/* Featured Products / Categories Quick Look */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-12">Öne Çıkanlar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Promo 1 */}
            <div className="group relative h-96 bg-gray-100 overflow-hidden flex items-center justify-center cursor-pointer">
              <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/20 transition duration-300"></div>
              <h3 className="relative z-10 font-serif text-3xl text-gray-900 bg-white/80 px-8 py-4 uppercase tracking-widest">FOTO KİTAP</h3>
            </div>
            {/* Promo 2 */}
            <div className="group relative h-96 bg-gray-100 overflow-hidden flex items-center justify-center cursor-pointer">
              <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-gray-900/20 transition duration-300"></div>
              <h3 className="relative z-10 font-serif text-3xl text-gray-900 bg-white/80 px-8 py-4 uppercase tracking-widest">LUSTICA</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-[#F4EDE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-300">
            <div className="px-4">
              <p className="font-serif text-4xl text-gray-900 mb-2">94%</p>
              <p className="font-sans text-sm text-gray-600 uppercase tracking-wider">Baskı kalitesi çok iyiydi</p>
            </div>
            <div className="px-4">
              <p className="font-serif text-4xl text-gray-900 mb-2">93%</p>
              <p className="font-sans text-sm text-gray-600 uppercase tracking-wider">Zamana meydan okuyor</p>
            </div>
            <div className="px-4">
              <p className="font-serif text-4xl text-gray-900 mb-2">100%</p>
              <p className="font-sans text-sm text-gray-600 uppercase tracking-wider">En özel hediye</p>
            </div>
            <div className="px-4">
              <p className="font-serif text-4xl text-gray-900 mb-2">93%</p>
              <p className="font-sans text-sm text-gray-600 uppercase tracking-wider">Seyahatleri tekrar yaşıyorum</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4">Müşterilerimizin Deneyimleri</h2>
            <p className="font-sans text-gray-500 max-w-2xl mx-auto">Markamız, her foto kitabı özel bir sanat eserine dönüştürerek kaliteyi ve şıklığı bir araya getiriyor.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Review 1 */}
            <div className="bg-[#FAFAFA] p-8 border border-gray-100">
              <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
              <h4 className="font-bold text-gray-900 mb-3 tracking-wide uppercase text-sm">EŞSİZ MARKA</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"Daha önce farklı bir fotokitap sipariş vermiştim ancak memnun kalmadığım için Lumaria’yı denemek istedim. Harika, aşırı özenli ve tertemiz bir çalışma gönderdiler. Paketleme de çok özeldi."</p>
              <p className="font-semibold text-gray-900 text-xs uppercase tracking-widest">— Kübranur Karalar</p>
            </div>
            {/* Review 2 */}
            <div className="bg-[#FAFAFA] p-8 border border-gray-100">
              <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
              <h4 className="font-bold text-gray-900 mb-3 tracking-wide uppercase text-sm">HARİKA</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"Baktıkça mutlu oluyorum. Harika bir anı koleksiyonu oldu. Bundan sonraki seyahatlerimde bir diğer motivasyon kaynağım da fotoğraflarımı sonrasında sizinle albüm oluşturmak olacak."</p>
              <p className="font-semibold text-gray-900 text-xs uppercase tracking-widest">— Bilge Şahin</p>
            </div>
            {/* Review 3 */}
            <div className="bg-[#FAFAFA] p-8 border border-gray-100">
              <div className="text-yellow-400 text-xl mb-4">★★★★★</div>
              <h4 className="font-bold text-gray-900 mb-3 tracking-wide uppercase text-sm">BASKI KALİTESİ 5/5</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 italic">"Sayfalardaki fotoğraf tamamen gerçeğiyle yansıtılmış ve kaliteli. Kitaplarım geldi, yine inanılmazlar. Tüm anılarım canlandı resmen, harika."</p>
              <p className="font-semibold text-gray-900 text-xs uppercase tracking-widest">— Eylül Avcı</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
