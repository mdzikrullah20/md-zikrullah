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

  const book = migrateBook({
    metadata: value.metadata,
    parts: value.parts,
    timeline: value.timeline,
    chapters: value.chapters,
  });
  const { parts, chapters } = book;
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

  return book;
}

// Older books and imported backups include two parts before the Hyderabad move.
function migrateBook(book: AutobiographyBookContent): AutobiographyBookContent {
  const cover = book.metadata.coverImageUrl;
  if ((cover === BOOK_META.coverImageUrl && book.metadata.coverImageAlt === 'Cinematic horizon artwork on book cover') ||
      cover === '/story/photo-1500530855697-b586d89ba3ee.jpg' ||
      cover.startsWith('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?') ||
      cover.startsWith('https://images.unsplash.com/photo-1648070480672-bd9285687dc0?')) {
    book = {
      ...book,
      metadata: {
        ...book.metadata,
        coverImageUrl: BOOK_META.coverImageUrl,
        coverImageAlt: BOOK_META.coverImageAlt,
      },
    };
  }
  const hyderabad = INITIAL_CHAPTERS.find(ch => ch.id === 'ch-10');
  if (hyderabad) {
    book = {
      ...book,
      chapters: book.chapters.map(ch => {
        if (ch.id !== hyderabad.id || !ch.imageUrl.includes('photo-1570168007204-dfb528c6958f')) return ch;
        const { imageUrl, imageCaption, imageAlt } = hyderabad;
        return { ...ch, imageUrl, imageCaption, imageAlt };
      }),
    };
  }
  const retired = new Set(['part-1', 'part-2']);
  if (!book.parts.some(p => retired.has(p.id)) &&
      !book.chapters.some(ch => retired.has(ch.partId))) return book;

  const parts = book.parts.filter(p => !retired.has(p.id)).map(part => {
    const current = BOOK_PARTS.find(p => p.id === part.id);
    return current ? { ...part, roman: current.roman } : part;
  });
  const metadata = { ...book.metadata };
  if (metadata.subtitle.startsWith('A Journey Through')) metadata.subtitle = BOOK_META.subtitle;
  if (metadata.colophon.startsWith('This digital memoir')) metadata.colophon = BOOK_META.colophon;
  if (metadata.closingNote.startsWith('Every chapter in this book')) metadata.closingNote = BOOK_META.closingNote;

  return {
    metadata,
    parts,
    timeline: book.timeline.filter(item =>
      !/^(Born in Harsingpur|Early School Education|One Year of Education|Returned to School|Completed Class 10|Two Years of Madarsa)/.test(item.title)
    ),
    chapters: book.chapters
      .filter(ch => !retired.has(ch.partId) && !/^ch-[1-9]$/.test(ch.id))
      .map((chapter, index) => {
        const part = parts.find(p => p.id === chapter.partId);
        const updated = { ...chapter, number: index + 1 };
        if (part) updated.partLabel = part.roman + ' — ' + part.title;
        const current = INITIAL_CHAPTERS.find(ch => ch.id === chapter.id);
        if (current && /^Part (IV|V) /.test(chapter.nextChapterPrompt)) {
          updated.nextChapterPrompt = current.nextChapterPrompt;
        }
        if (current && chapter.id === 'ch-25') {
          if (/^Chapter 2[45] is/.test(chapter.hook)) updated.hook = current.hook;
          updated.paragraphs = chapter.paragraphs.map(text =>
            text.startsWith('From Harsingpur in Darbhanga') ? current.paragraphs[0] : text
          );
        }
        return updated;
      }),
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
    const migrated = parseBookContent(JSON.parse(previousBook));
    saveBookContent(migrated);
    return migrated;
  }

  const legacyChapters = localStorage.getItem(LEGACY_CHAPTERS_KEY);
  if (legacyChapters) {
    const parsed: unknown = JSON.parse(legacyChapters);
    if (!Array.isArray(parsed) || !parsed.every(isChapter)) {
      throw new Error('Saved chapter data is invalid.');
    }
    const migrated = parseBookContent({ ...defaults, chapters: parsed });
    saveBookContent(migrated);
    return migrated;
  }

  return defaults;
}

export function saveBookContent(content: AutobiographyBookContent): void {
  localStorage.setItem(BOOK_STORAGE_KEY, JSON.stringify(content));
}
