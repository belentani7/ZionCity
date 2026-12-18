import { LEXICON_MYTH_SOUND, type LexiconCategory, type LexiconEntry } from './lexicon_myth_sound'
import { LEXICON_WEBGL_ARCHIVE } from './lexicon_webgl_archive'

export type { LexiconCategory, LexiconEntry }

export const UNIVERSE_LEXICON: LexiconEntry[] = [
  ...LEXICON_MYTH_SOUND,
  ...LEXICON_WEBGL_ARCHIVE,
]

export const LEXICON_CATEGORIES: LexiconCategory[] = ['myth', 'sound', 'webgl', 'archive']
