/* Shapes of the saved data, for VS Code autocomplete and hover only. The build ignores this folder.
   Everything is stored on the phone in localStorage. Keys:
     stbridget-data           AppState (below)
     stbridget-pin            { salt, hash } of the 4-digit PIN
     stbridget-theme          "auto" | "light" | "dark"
     stbridget-data-lang      "en" | "la"   (the prayer sheet's language)
     stbridget-data-size      0–6           (the a / A text size step)
     stbridget-data-beads     today's icon-row counts (BeadState)
     stbridget-data-progress  today's furthest-opened prayer, for the crimson colouring */

/** One devotion: a year of the 15 prayers ("one") or twelve years of the 7 prayers ("twelve").
 *  Days are numbered from 0 = the day it was begun; a year is always 365 days. */
interface Commitment {
  id: string;
  kind: 'one' | 'twelve';
  intention: string;
  /** when it was begun (ISO time); day 0 is that calendar day */
  start: string;
  createdAt: number;
  /** day number → when it was marked prayed (ISO time) */
  prayed: Record<number, string>;
  /** day numbers that were marked later, as made up */
  madeUp: Record<number, true>;
  /** day number → when its first icon was tapped in the prayer sheet (for Morning Offering) */
  begun?: Record<number, string>;
  /** day number → the reflection written for it */
  reflections: Record<number, { text: string; updatedAt: string }>;
  /** when the last day was marked (ISO time), or null while in progress */
  completedAt: string | null;
}

interface JournalEntry {
  id: string;
  text: string;
  createdAt: number;
  /** the commitment it was begun as, once used */
  usedIn?: string;
  usedAt?: string;
}

interface AppState {
  commitments: Commitment[];
  /** the devotion shown for each kind */
  current: { one: string | null; twelve: string | null };
  /** the devotion the app opens to: the last one chosen */
  defaultKind: 'one' | 'twelve';
  journal: JournalEntry[];
  /** achievement id → when it was first earned (ISO time) */
  ach?: Record<string, string>;
  /** true once the first achievement check has run (so old history is credited quietly in one pop-up) */
  achInit?: boolean;
  /** things done that history can't show: opening the Shroud, praying in Latin */
  flags?: { latin?: boolean; shroud?: boolean };
  updatedAt: number;
}

/** Today's place in the prayers. c["one:<id>"][step] = how many icons of that row are lit. */
interface BeadState {
  day: string;
  c: Record<string, Record<number, number>>;
  /** "one:<id>" → when the first icon of today was tapped */
  t?: Record<string, string>;
}
