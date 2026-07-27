'use server'

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function saveProduct(formData: FormData) {
  const id = formData.get('id') as string;
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const price = parseFloat(formData.get('price') as string);
  const image = formData.get('image') as string;
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  const category = "Genel"; // Default category

  if (id && id !== 'new') {
    await prisma.product.update({
      where: { id },
      data: { name, description, price, image, slug, category }
    });
  } else {
    await prisma.product.create({
      data: { name, description, price, image, slug, category }
    });
  }

  revalidatePath('/admin/products');
  revalidatePath('/koleksiyon');
  redirect('/admin/products');
}

export async function deleteProduct(formData: FormData) {
  const id = formData.get('id') as string;
  
  if (id) {
    await prisma.product.delete({ where: { id } });
  }

  revalidatePath('/admin/products');
  revalidatePath('/koleksiyon');
  redirect('/admin/products');
}
