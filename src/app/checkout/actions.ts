'use server'

import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';

export async function createOrder(formData: FormData) {
  const email = formData.get('email') as string;
  const firstName = formData.get('firstName') as string;
  const lastName = formData.get('lastName') as string;
  const address = formData.get('address') as string;
  const city = formData.get('city') as string;
  const district = formData.get('district') as string;
  
  // Create a random order number
  const orderNumber = 'LUM' + Math.floor(100000 + Math.random() * 900000).toString();

  // For demo purposes, we will just fetch the first product in DB to link it
  const product = await prisma.product.findFirst();
  const totalAmount = product ? product.price : 899.90;

  const order = await prisma.order.create({
    data: {
      orderNumber,
      totalAmount,
      status: 'PENDING',
      customerName: `${firstName} ${lastName}`,
      customerEmail: email,
      customerAddress: `${address} ${district}/${city}`,
      items: product ? {
        create: [
          {
            productId: product.id,
            quantity: 1,
            price: product.price
          }
        ]
      } : undefined
    }
  });

  redirect(`/kargo-takibi?orderNumber=${orderNumber}`);
}
