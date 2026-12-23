import type { ProgramKey } from './routes';

/** Each program is one piece of the wall. */
export const pieces: Record<ProgramKey, { paint: 'yellow' | 'red' | 'green' | 'blue'; rows: string[] }> = {
  education: { paint: 'yellow', rows: ['..y', 'yyy'] },
  nutrition: { paint: 'red', rows: ['rrr', '.r.'] },
  health: { paint: 'green', rows: ['.gg', 'gg.'] },
  vocational: { paint: 'blue', rows: ['bb', 'bb'] },
};
