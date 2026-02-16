'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin, hashPassword } from '@/lib/auth';
import { parseDeck } from '@/lib/deck-schema';
import { prisma } from '@/lib/prisma';

export interface AdminActionState {
  status: 'idle' | 'success' | 'error';
  message?: string;
}

export async function createCustomerAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  const name = String(formData.get('name') ?? '').trim();
  if (!name) return { status: 'error', message: 'Customer name is required.' };

  await prisma.customer.create({ data: { name } });
  revalidatePath('/admin');
  return { status: 'success', message: 'Customer created.' };
}

export async function createUserAction(_prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  await requireAdmin();

  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  const customerId = String(formData.get('customerId') ?? '');
  const isAdmin = String(formData.get('isAdmin') ?? '') === 'on';

  if (!email || !password || !customerId) {
    return { status: 'error', message: 'Email, password, and customer are required.' };
  }

  const passwordHash = await hashPassword(password);

  await prisma.user.create({
    data: {
      email,
      passwordHash,
      customerId,
      isAdmin
    }
  });

  revalidatePath('/admin');
  return { status: 'success', message: 'User created.' };
}

export async function createProjectAction(
  _prev: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  await requireAdmin();

  const name = String(formData.get('name') ?? '').trim();
  const customerId = String(formData.get('customerId') ?? '');

  if (!name || !customerId) {
    return { status: 'error', message: 'Project name and customer are required.' };
  }

  await prisma.project.create({ data: { name, customerId, published: false } });
  revalidatePath('/admin');
  return { status: 'success', message: 'Project created as draft.' };
}

export async function publishDeckAction(_prev: AdminActionState, formData: FormData): Promise<AdminActionState> {
  await requireAdmin();

  const projectId = String(formData.get('projectId') ?? '');
  const deckRaw = String(formData.get('deckJson') ?? '').trim();

  if (!projectId || !deckRaw) {
    return { status: 'error', message: 'Project and deck JSON are required.' };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(deckRaw);
  } catch {
    return { status: 'error', message: 'Deck JSON is not valid JSON syntax.' };
  }

  const parsedDeck = parseDeck(parsedJson);
  if (!parsedDeck.success) {
    const details = parsedDeck.error.issues
      .map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`)
      .join('; ');
    return { status: 'error', message: `Deck schema validation failed: ${details}` };
  }

  await prisma.project.update({
    where: { id: projectId },
    data: {
      deckJson: parsedDeck.data,
      published: true
    }
  });

  revalidatePath('/admin');
  revalidatePath('/projects');
  return { status: 'success', message: 'Deck saved and published.' };
}
