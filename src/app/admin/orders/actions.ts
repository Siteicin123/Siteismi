'use server'

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function updateTracking(formData: FormData) {
  const id = formData.get('id') as string;
  const trackingNumber = formData.get('trackingNumber') as string;

  if (id && trackingNumber) {
    await prisma.order.update({
      where: { id },
      data: { 
        trackingNumber,
        status: 'SHIPPED' // Automatically update status when tracking is added
      }
    });
  }

  revalidatePath('/admin/orders');
  revalidatePath('/kargo-takibi');
}
