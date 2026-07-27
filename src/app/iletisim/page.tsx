'use client';

export default function ContactPage() {
  return (
    <div className="bg-[#FAFAFA] min-h-screen pt-12 pb-24 font-sans">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100">
          <h1 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6 text-center">İletişim</h1>
          <p className="text-gray-500 mb-10 text-center text-sm leading-relaxed max-w-lg mx-auto">
            Bizimle ilgili sorularınız, önerileriniz veya destek talepleriniz için aşağıdaki formu doldurarak bizimle iletişime geçebilirsiniz.
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="text-left">
                <label htmlFor="name" className="block text-xs font-semibold text-gray-700 uppercase tracking-widest mb-2">İsim Soyisim</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition"
                />
              </div>
              <div className="text-left">
                <label htmlFor="email" className="block text-xs font-semibold text-gray-700 uppercase tracking-widest mb-2">E-posta</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition"
                />
              </div>
            </div>
            
            <div className="text-left">
              <label htmlFor="message" className="block text-xs font-semibold text-gray-700 uppercase tracking-widest mb-2">Mesajınız</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full border border-gray-300 px-4 py-3 focus:outline-none focus:border-primary transition resize-none"
              ></textarea>
            </div>

            <button className="w-full bg-primary hover:bg-primary/90 text-white font-sans font-semibold py-4 uppercase tracking-widest text-sm transition duration-300">
              Gönder
            </button>
          </form>
          
        </div>

      </div>
    </div>
  );
}
