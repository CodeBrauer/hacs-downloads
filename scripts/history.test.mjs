import { describe, expect, it } from 'vitest';
import { retainSnapshots } from './history.mjs';

describe('history retention', () => {
  const early = { capturedAt: '2026-12-16T00:28:21.802Z', projects: {} };
  const late = { capturedAt: '2026-12-16T15:27:16.976Z', projects: {} };

  it('keeps both captures when a delayed run lands on the same UTC date', () => {
    expect(retainSnapshots([early], late)).toEqual([early, late]);
  });

  it('replaces only an exact replay and keeps snapshots ordered', () => {
    const replay = { ...early, projects: { example: { total: 32 } } };
    expect(retainSnapshots([late, early], replay)).toEqual([replay, late]);
  });

  it('keeps the 400-day boundary and drops older measurements', () => {
    const boundary = Date.parse(late.capturedAt) - 400 * 86_400_000;
    const kept = { capturedAt: new Date(boundary).toISOString() };
    const expired = { capturedAt: new Date(boundary - 1).toISOString() };
    expect(retainSnapshots([expired, kept], late)).toEqual([kept, late]);
  });
});
