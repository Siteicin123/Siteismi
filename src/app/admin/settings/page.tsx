import prisma from '@/lib/prisma';
import { updateSiteSettings } from './actions';

export default async function AdminSettings() {
  const settings = await prisma.siteSetting.findUnique({ where: { id: 1 } });

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Site Ayarları</h1>
      </div>

      <div className="bg-white shadow sm:rounded-md border border-gray-100 p-6 md:p-8">
        <form action={updateSiteSettings} className="space-y-8">
          
          <div className="space-y-6">
            <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">Genel Bilgiler</h2>
            
            <div>
              <label htmlFor="siteName" className="block text-sm font-medium text-gray-700">Site Adı (Logo Metni)</label>
              <div className="mt-1">
                <input type="text" name="siteName" id="siteName" defaultValue={settings?.siteName} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="announcementText" className="block text-sm font-medium text-gray-700">Duyuru Çubuğu Metni</label>
              <div className="mt-1">
                <input type="text" name="announcementText" id="announcementText" defaultValue={settings?.announcementText} className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">Ana Sayfa (Hero Bölümü)</h2>
            
            <div>
              <label htmlFor="heroTitle" className="block text-sm font-medium text-gray-700">Büyük Başlık</label>
              <div className="mt-1">
                <input type="text" name="heroTitle" id="heroTitle" defaultValue={settings?.heroTitle} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm" />
              </div>
            </div>

            <div>
              <label htmlFor="heroSubtitle" className="block text-sm font-medium text-gray-700">Alt Açıklama Metni</label>
              <div className="mt-1">
                <textarea name="heroSubtitle" id="heroSubtitle" rows={3} defaultValue={settings?.heroSubtitle} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm resize-none" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">Alt Bilgi (Footer)</h2>
            
            <div>
              <label htmlFor="footerDescription" className="block text-sm font-medium text-gray-700">Hakkımızda Özeti</label>
              <div className="mt-1">
                <textarea name="footerDescription" id="footerDescription" rows={3} defaultValue={settings?.footerDescription} required className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm resize-none" />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-gray-900 text-white px-6 py-3 text-sm font-medium rounded hover:bg-gray-800 transition">
              Ayarları Kaydet
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
