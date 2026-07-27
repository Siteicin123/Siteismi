'use server'

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function saveMenu(formData: FormData) {
  const id = formData.get('id') as string;
  const title = formData.get('title') as string;
  const url = formData.get('url') as string;
  const position = formData.get('position') as string;
  const order = parseInt(formData.get('order') as string, 10) || 0;

  if (id && id !== 'new') {
    await prisma.menuItem.update({
      where: { id },
      data: { title, url, position, order }
    });
  } else {
    await prisma.menuItem.create({
      data: { title, url, position, order }
    });
  }

  revalidatePath('/');
  revalidatePath('/admin/menus');
  redirect('/admin/menus');
}

export async function deleteMenu(formData: FormData) {
  const id = formData.get('id') as string;
  
  if (id) {
    await prisma.menuItem.delete({ where: { id } });
  }

  revalidatePath('/');
  revalidatePath('/admin/menus');
  redirect('/admin/menus');
}
