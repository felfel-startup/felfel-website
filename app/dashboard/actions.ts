'use server';
import { ObjectId } from 'mongodb';
import { getServerSession } from 'next-auth';
import { revalidatePath } from 'next/cache';
import { authOptions } from '@/lib/auth';
import { getMessages } from '@/lib/db';

export async function updateMessage(form: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) throw new Error('Unauthorized');
  const id = String(form.get('id'));
  const action = String(form.get('action'));
  if (!ObjectId.isValid(id)) return;
  const messages = await getMessages();
  const filter = { _id: new ObjectId(id) };
  if (action === 'delete') await messages.deleteOne(filter);
  else if (['new', 'read', 'replied'].includes(action)) await messages.updateOne(filter, { $set: { status: action, updatedAt: new Date() } });
  revalidatePath('/dashboard');
}
