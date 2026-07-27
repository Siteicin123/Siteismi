'use server'

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function savePage(formData: FormData) {
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const content = formData.get('content') as string;

  if (id && id !== 'new') {
    await prisma.page.update({
      where: { id },
      data: { title, slug, content }
    });
  } else {
    await prisma.page.create({
      data: { title, slug, content }
    });
  }

  revalidatePath('/admin/pages');
  revalidatePath(`/${slug}`);
  redirect('/admin/pages');
}

export async function deletePage(formData: FormData) {
  const id = formData.get('id') as string;
  const page = await prisma.page.findUnique({ where: { id } });
  
  if (page) {
    await prisma.page.delete({ where: { id } });
    revalidatePath(`/${page.slug}`);
  }

  revalidatePath('/admin/pages');
  redirect('/admin/pages');
}
