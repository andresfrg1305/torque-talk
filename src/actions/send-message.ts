'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { z } from 'zod';

const MessageSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido.'),
  message: z.string().min(1, 'El mensaje es requerido.'),
});

export async function sendMessage(prevState: any, formData: FormData) {
  const validatedFields = MessageSchema.safeParse({
    name: formData.get('name'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Por favor, completa todos los campos.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, message } = validatedFields.data;

  try {
    await addDoc(collection(db, 'messages'), {
      name,
      message,
      createdAt: serverTimestamp(),
    });

    return { success: true, message: '¡Gracias por tu mensaje! Te contactaremos pronto.' };
  } catch (error) {
    console.error('Error al enviar el mensaje:', error);
    return { success: false, message: 'Ocurrió un error al enviar tu mensaje. Por favor, inténtalo de nuevo.' };
  }
}
