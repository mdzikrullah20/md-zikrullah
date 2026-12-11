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

export const BOOK_STORAGE_KEY = 'zikrullah_autobiography_book_v3';
const PREVIOUS_BOOK_STORAGE_KEY = 'zikrullah_autobiography_book_v2';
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

function removeMadarsaJourney(
  content: AutobiographyBookContent,
): AutobiographyBookContent {
  const oldPartSubtitle =
    'Madarsa study in Bihar, a year in Punjab, returning to school in Class 6, and Class 10.';
  const oldSchoolPrompt =
    'Part II begins as my learning path takes a two-year turn in a madarsa in Bihar.';
  const oldClosingSummary =
    'From Harsingpur in Darbhanga, Bihar, through madarsa and school years, Punjab, Class 10, MANUU in Hyderabad, Diploma ECE, networking, IT support, B.Tech CSE, and software development—every chapter has brought me here.';

  return {
    ...content,
    parts: content.parts.map((part) =>
      part.id === 'part-2' && part.subtitle === oldPartSubtitle
        ? {
            ...part,
            subtitle:
              'A year in Punjab, returning to school in Class 6, and completing Class 10.',
          }
        : part,
    ),
    timeline: content.timeline.filter(
      (milestone) =>
        milestone.dateLabel !== 'Madarsa (2 Years)' &&
        milestone.title !== 'Two Years of Madarsa Education in Bihar',
    ),
    chapters: content.chapters
      .filter(
        (chapter) =>
          chapter.id !== 'ch-5' && chapter.title !== 'My Madarsa Journey',
      )
      .map((chapter) => ({
        ...chapter,
        number: chapter.number > 5 ? chapter.number - 1 : chapter.number,
        nextChapterPrompt:
          chapter.id === 'ch-4' &&
          chapter.nextChapterPrompt === oldSchoolPrompt
            ? 'Part II begins as my education continues in Punjab.'
            : chapter.nextChapterPrompt,
        hook:
          chapter.id === 'ch-25' &&
          chapter.hook ===
            'Chapter 25 is not an ending—it is an open margin waiting for the next years of life.'
            ? 'Chapter 24 is not an ending—it is an open margin waiting for the next years of life.'
            : chapter.hook,
        paragraphs: chapter.paragraphs.map((paragraph) =>
          paragraph === oldClosingSummary
            ? 'From Harsingpur in Darbhanga, Bihar, through school years, Punjab, Class 10, MANUU in Hyderabad, Diploma ECE, networking, IT support, B.Tech CSE, and software development—every chapter has brought me here.'
            : paragraph,
        ),
      })),
  };
}

export function loadBookContent(): AutobiographyBookContent {
  const defaults = createDefaultBookContent();
  const saved = localStorage.getItem(BOOK_STORAGE_KEY);

  if (saved) {
    return parseBookContent(JSON.parse(saved));
  }

  const previousBook = localStorage.getItem(PREVIOUS_BOOK_STORAGE_KEY);
  if (previousBook) {
    const migrated = removeMadarsaJourney(
      parseBookContent(JSON.parse(previousBook)),
    );
    saveBookContent(migrated);
    return migrated;
  }

  const legacyChapters = localStorage.getItem(LEGACY_CHAPTERS_KEY);
  if (legacyChapters) {
    const parsed: unknown = JSON.parse(legacyChapters);
    if (!Array.isArray(parsed) || !parsed.every(isChapter)) {
      throw new Error('Saved chapter data is invalid.');
    }
    const migrated = removeMadarsaJourney(
      parseBookContent({ ...defaults, chapters: parsed }),
    );
    saveBookContent(migrated);
    return migrated;
  }

  return defaults;
}

export function saveBookContent(content: AutobiographyBookContent): void {
  localStorage.setItem(BOOK_STORAGE_KEY, JSON.stringify(content));
}
