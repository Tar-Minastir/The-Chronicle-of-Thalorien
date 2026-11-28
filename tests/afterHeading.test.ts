import { describe, expect, it } from 'vitest';
import { afterHeading } from '../src/ui/Codex';

describe('afterHeading (heading shown once, passage from where it stops)', () => {
  it('removes a bold lead equal to the name and keeps the rest verbatim', () => {
    expect(afterHeading('**Teleport home and Harrowmere** (Days 8–9): a double mishap', 'Teleport home and Harrowmere')).toBe('(Days 8–9): a double mishap');
  });
  it('skips a colon or dash after the name', () => {
    expect(afterHeading('The silences: locks, not shields.', 'The silences')).toBe('locks, not shields.');
  });
  it('matches a cut-off name (ending in …) against the start of the passage', () => {
    expect(afterHeading('campaign-chronicle.md, character-sheet.md (common knowledge)', 'campaign-chronicle.md, character-sheet.md…')).toBe('(common knowledge)');
  });
  it('returns null when the passage does not start with the name', () => {
    expect(afterHeading('Send word of the victory', 'After the Dragon')).toBeNull();
  });
  it('leaves only the trailing marker for a passage that merely repeats the name', () => {
    expect(afterHeading('After the Dragon (new)', 'After the Dragon')).toBe('(new)');
  });
});
