'use server'

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function updateSiteSettings(formData: FormData) {
  const siteName = formData.get('siteName') as string;
  const announcementText = formData.get('announcementText') as string;
  const heroTitle = formData.get('heroTitle') as string;
  const heroSubtitle = formData.get('heroSubtitle') as string;
  const footerDescription = formData.get('footerDescription') as string;

  await prisma.siteSetting.upsert({
    where: { id: 1 },
    update: {
      siteName,
      announcementText,
      heroTitle,
      heroSubtitle,
      footerDescription,
    },
    create: {
      id: 1,
      siteName,
      announcementText,
      heroTitle,
      heroSubtitle,
      footerDescription,
    }
  });

  // Revalidate public pages to reflect changes immediately
  revalidatePath('/');
  revalidatePath('/collections');
  revalidatePath('/product/[slug]', 'page');
  revalidatePath('/arama');

  redirect('/admin/dashboard');
}
