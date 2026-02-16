import { describe, expect, it } from 'vitest';
import { parseDeck } from '../lib/deck-schema';

describe('deck schema', () => {
  it('accepts a valid deck payload', () => {
    const result = parseDeck({
      title: 'Deck',
      client: 'Acme',
      date: '2026-01-01T00:00:00.000Z',
      sections: [
        {
          id: 'one',
          title: 'Section One',
          blocks: [
            { type: 'heading', title: 'Hello' },
            { type: 'bullets', title: 'Plan', items: ['A', 'B'] },
            { type: 'callout', variant: 'insight', text: 'Useful.' },
            {
              type: 'table',
              title: 'Metrics',
              headers: ['KPI'],
              rows: [['100%']]
            }
          ]
        }
      ]
    });

    expect(result.success).toBe(true);
  });

  it('rejects invalid callout variant', () => {
    const result = parseDeck({
      title: 'Deck',
      client: 'Acme',
      date: '2026-01-01T00:00:00.000Z',
      sections: [
        {
          id: 'one',
          title: 'Section One',
          blocks: [{ type: 'callout', variant: 'wrong', text: 'Nope' }]
        }
      ]
    });

    expect(result.success).toBe(false);
  });
});
