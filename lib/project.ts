import { notFound } from 'next/navigation';
import { parseDeck } from '@/lib/deck-schema';
import { prisma } from '@/lib/prisma';

export async function getProjectsForCustomer(customerId: string) {
  return prisma.project.findMany({
    where: {
      customerId,
      published: true
    },
    select: {
      id: true,
      name: true,
      updatedAt: true
    },
    orderBy: { updatedAt: 'desc' }
  });
}

export async function getProjectDeckForCustomer(customerId: string, projectId: string) {
  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      customerId,
      published: true
    },
    select: {
      id: true,
      name: true,
      deckJson: true,
      customer: { select: { name: true } }
    }
  });

  if (!project || !project.deckJson) {
    notFound();
  }

  const parsed = parseDeck(project.deckJson);
  if (!parsed.success) {
    throw new Error('Stored deck JSON is invalid. Please contact an administrator.');
  }

  return { project, deck: parsed.data };
}
