import { PrismaClient } from '@prisma/client';
import { hashPassword } from '../lib/password';

const prisma = new PrismaClient();

async function main() {
  const customer = await prisma.customer.upsert({
    where: { id: 'seed-customer-acme' },
    update: { name: 'Acme Industries' },
    create: {
      id: 'seed-customer-acme',
      name: 'Acme Industries'
    }
  });

  const passwordHash = await hashPassword('Password123!');

  await prisma.user.upsert({
    where: { email: 'admin@acme.com' },
    update: {
      passwordHash,
      customerId: customer.id,
      isAdmin: true
    },
    create: {
      email: 'admin@acme.com',
      passwordHash,
      customerId: customer.id,
      isAdmin: true
    }
  });

  const exampleDeck = {
    title: 'Q4 Growth Plan',
    client: 'Acme Industries',
    date: new Date().toISOString(),
    sections: [
      {
        id: 'exec-summary',
        title: 'Executive Summary',
        blocks: [
          {
            type: 'heading',
            title: 'Momentum with clear upside',
            subtitle: 'Revenue trending +18% QoQ with margin headroom'
          },
          {
            type: 'callout',
            variant: 'insight',
            text: 'Pipeline quality improved after tightening qualification criteria.'
          }
        ]
      },
      {
        id: 'priorities',
        title: 'Strategic Priorities',
        blocks: [
          {
            type: 'bullets',
            title: 'Top initiatives',
            items: [
              'Expand partner channel in two regions',
              'Launch new onboarding flow to reduce time-to-value',
              'Shift budget from low-performing paid campaigns'
            ]
          },
          {
            type: 'table',
            title: 'KPI Targets',
            headers: ['Metric', 'Current', 'Q4 Target'],
            rows: [
              ['Net revenue retention', '103%', '108%'],
              ['CAC payback', '14 months', '11 months'],
              ['Activation rate', '58%', '72%']
            ]
          },
          {
            type: 'callout',
            variant: 'recommendation',
            text: 'Prioritize onboarding and activation in sprint planning for next 6 weeks.'
          }
        ]
      }
    ]
  };

  await prisma.project.upsert({
    where: { id: 'seed-project-q4' },
    update: {
      name: 'Q4 Growth Plan',
      customerId: customer.id,
      deckJson: exampleDeck,
      published: true
    },
    create: {
      id: 'seed-project-q4',
      name: 'Q4 Growth Plan',
      customerId: customer.id,
      deckJson: exampleDeck,
      published: true
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error('Seed failed', error);
    await prisma.$disconnect();
    process.exit(1);
  });
