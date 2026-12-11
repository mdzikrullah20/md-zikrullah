import {
  AutobiographyChapter,
  BOOK_META,
  BOOK_PARTS,
  BookMetadata,
  BookPartMeta,
  INITIAL_CHAPTERS,
  PERSONAL_TIMELINE,
  TimelineMilestone,
} from './autobiographyChapters';

export interface AutobiographyBookContent {
  metadata: BookMetadata;
  parts: BookPartMeta[];
  timeline: TimelineMilestone[];
  chapters: AutobiographyChapter[];
}

export const BOOK_STORAGE_KEY = 'zikrullah_autobiography_book_v2';
const LEGACY_CHAPTERS_KEY = 'zikrullah_autobiography_chapters_v1';

export function createDefaultBookContent(): AutobiographyBookContent {
  return {
    metadata: { ...BOOK_META },
    parts: BOOK_PARTS.map((part) => ({ ...part })),
    timeline: PERSONAL_TIMELINE.map((milestone) => ({ ...milestone })),
    chapters: INITIAL_CHAPTERS.map((chapter) => ({
      ...chapter,
      paragraphs: [...chapter.paragraphs],
    })),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isBookMetadata(value: unknown): value is BookMetadata {
  return (
    isRecord(value) &&
    typeof value.title === 'string' &&
    typeof value.author === 'string' &&
    typeof value.subtitle === 'string' &&
    typeof value.locationNote === 'string' &&
    typeof value.coverImageUrl === 'string' &&
    typeof value.coverImageAlt === 'string' &&
    typeof value.dedication === 'string' &&
    typeof value.colophon === 'string' &&
    typeof value.imageCredit === 'string' &&
    typeof value.timelineTitle === 'string' &&
    typeof value.closingTitle === 'string' &&
    typeof value.closingNote === 'string' &&
    typeof value.closingPhrase === 'string'
  );
}

function isBookPart(value: unknown): value is BookPartMeta {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.roman === 'string' &&
    typeof value.title === 'string' &&
    typeof value.subtitle === 'string' &&
    typeof value.epigraph === 'string'
  );
}

function isMilestone(value: unknown): value is TimelineMilestone {
  return (
    isRecord(value) &&
    typeof value.dateLabel === 'string' &&
    typeof value.title === 'string' &&
    typeof value.detail === 'string' &&
    typeof value.confirmed === 'boolean'
  );
}

function isChapter(value: unknown): value is AutobiographyChapter {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.number === 'number' &&
    Number.isFinite(value.number) &&
    typeof value.partId === 'string' &&
    typeof value.partLabel === 'string' &&
    typeof value.title === 'string' &&
    typeof value.timeframe === 'string' &&
    typeof value.hook === 'string' &&
    Array.isArray(value.paragraphs) &&
    value.paragraphs.every((paragraph) => typeof paragraph === 'string') &&
    typeof value.quote === 'string' &&
    typeof value.reflection === 'string' &&
    typeof value.whatILearned === 'string' &&
    typeof value.nextChapterPrompt === 'string' &&
    typeof value.imageUrl === 'string' &&
    typeof value.imageCaption === 'string' &&
    typeof value.imageAlt === 'string'
  );
}

export function parseBookContent(value: unknown): AutobiographyBookContent {
  if (!isRecord(value) || !isBookMetadata(value.metadata)) {
    throw new Error('Book details are missing or invalid.');
  }

  if (
    !Array.isArray(value.parts) ||
    !value.parts.every(isBookPart)
  ) {
    throw new Error('Book parts are missing or invalid.');
  }

  if (
    !Array.isArray(value.timeline) ||
    !value.timeline.every(isMilestone)
  ) {
    throw new Error('Timeline entries are missing or invalid.');
  }

  if (!Array.isArray(value.chapters) || !value.chapters.every(isChapter)) {
    throw new Error('Chapters are missing or invalid.');
  }

  const parts = value.parts;
  const chapters = value.chapters;
  const partIds = new Set(parts.map((part) => part.id));

  if (partIds.size !== parts.length) {
    throw new Error('Each book part must have a unique ID.');
  }
  if (chapters.some((chapter) => !partIds.has(chapter.partId))) {
    throw new Error('Every chapter must be assigned to an existing book part.');
  }
  if (new Set(chapters.map((chapter) => chapter.id)).size !== chapters.length) {
    throw new Error('Each chapter must have a unique ID.');
  }

  return {
    metadata: value.metadata,
    parts,
    timeline: value.timeline as TimelineMilestone[],
    chapters,
  };
}

export function loadBookContent(): AutobiographyBookContent {
  const defaults = createDefaultBookContent();
  const saved = localStorage.getItem(BOOK_STORAGE_KEY);

  if (saved) {
    return parseBookContent(JSON.parse(saved));
  }

  const legacyChapters = localStorage.getItem(LEGACY_CHAPTERS_KEY);
  if (legacyChapters) {
    const parsed: unknown = JSON.parse(legacyChapters);
    if (!Array.isArray(parsed) || !parsed.every(isChapter)) {
      throw new Error('Saved chapter data is invalid.');
    }
    return parseBookContent({ ...defaults, chapters: parsed });
  }

  return defaults;
}

export function saveBookContent(content: AutobiographyBookContent): void {
  localStorage.setItem(BOOK_STORAGE_KEY, JSON.stringify(content));
}
