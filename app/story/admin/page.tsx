'use client';

import Link from 'next/link';
import { ChangeEvent, ReactNode, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookText,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  AutobiographyChapter,
  BookMetadata,
  BookPartMeta,
  TimelineMilestone,
} from '@/app/data/autobiographyChapters';
import {
  AutobiographyBookContent,
  createDefaultBookContent,
  loadBookContent,
  parseBookContent,
  saveBookContent,
} from '@/app/data/autobiographyStorage';

type AdminSection = 'overview' | 'book' | 'parts' | 'timeline' | 'chapters';

const sections: { id: AdminSection; label: string; icon: typeof BookOpen }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'book', label: 'Book details', icon: BookOpen },
  { id: 'parts', label: 'Parts', icon: Layers },
  { id: 'timeline', label: 'Timeline', icon: CalendarDays },
  { id: 'chapters', label: 'Chapters', icon: BookText },
];

const metadataFields: { key: keyof BookMetadata; label: string; multiline?: boolean }[] = [
  { key: 'title', label: 'Book title' },
  { key: 'author', label: 'Author' },
  { key: 'subtitle', label: 'Subtitle', multiline: true },
  { key: 'locationNote', label: 'Author location' },
  { key: 'coverImageUrl', label: 'Cover image URL' },
  { key: 'coverImageAlt', label: 'Cover image description' },
  { key: 'dedication', label: 'Dedication', multiline: true },
  { key: 'colophon', label: 'Colophon text', multiline: true },
  { key: 'imageCredit', label: 'Image credit', multiline: true },
  { key: 'timelineTitle', label: 'Timeline page title' },
  { key: 'closingTitle', label: 'Closing page title' },
  { key: 'closingNote', label: 'Closing page text', multiline: true },
  { key: 'closingPhrase', label: 'Closing page phrase' },
];

const inputClass =
  'mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-sm text-stone-900 outline-none transition focus:border-amber-700 focus:ring-2 focus:ring-amber-700/15';

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = 'text',
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  type?: string;
  disabled?: boolean;
}) {
  return (
    <label className="block min-w-0 text-sm font-medium text-stone-700">
      {label}
      {multiline ? (
        <textarea
          className={`${inputClass} min-h-28 resize-y leading-relaxed`}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        />
      ) : (
        <input
          className={inputClass}
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
        />
      )}
    </label>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">{description}</p>
      </div>
      {action}
    </div>
  );
}

export default function StoryAdminPage() {
  const [book, setBook] = useState<AutobiographyBookContent>(createDefaultBookContent);
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [selectedChapterId, setSelectedChapterId] = useState('');
  const [hasChanges, setHasChanges] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const saved = loadBookContent();
      setBook(saved);
      setSelectedChapterId(saved.chapters[0]?.id ?? '');
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? `Could not load saved book data: ${loadError.message}`
          : 'Could not load saved book data.',
      );
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!hasChanges) return;
    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener('beforeunload', warnBeforeLeaving);
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
  }, [hasChanges]);

  const selectedChapter = useMemo(
    () => book.chapters.find((chapter) => chapter.id === selectedChapterId),
    [book.chapters, selectedChapterId],
  );

  const updateBook = (updater: (current: AutobiographyBookContent) => AutobiographyBookContent) => {
    setBook(updater);
    setHasChanges(true);
    setMessage('');
    setError('');
  };

  const updateChapter = (id: string, changes: Partial<AutobiographyChapter>) => {
    const updatedId = changes.id;
    updateBook((current) => ({
      ...current,
      chapters: current.chapters.map((chapter) =>
        chapter.id === id ? { ...chapter, ...changes } : chapter,
      ),
    }));
    if (updatedId !== undefined && selectedChapterId === id) {
      setSelectedChapterId(updatedId);
    }
  };

  const handleSave = () => {
    try {
      const validBook = parseBookContent(book);
      saveBookContent(validBook);
      setBook(validBook);
      setHasChanges(false);
      setError('');
      setMessage('All book changes are saved in this browser.');
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : 'Could not save book data.');
      setMessage('');
    }
  };

  const handleExport = () => {
    try {
      const file = new Blob([JSON.stringify(parseBookContent(book), null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'autobiography-book.json';
      link.click();
      URL.revokeObjectURL(url);
      setMessage('Book data exported as JSON.');
      setError('');
    } catch (exportError) {
      setError(exportError instanceof Error ? exportError.message : 'Could not export book data.');
      setMessage('');
    }
  };

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const imported: unknown = JSON.parse(await file.text());
      const validBook = parseBookContent(imported);
      setBook(validBook);
      setSelectedChapterId(validBook.chapters[0]?.id ?? '');
      setHasChanges(true);
      setMessage('Backup loaded. Save changes to apply it to the story.');
      setError('');
      setActiveSection('overview');
    } catch (importError) {
      setError(
        importError instanceof Error
          ? `Could not import this backup: ${importError.message}`
          : 'Could not import this backup.',
      );
      setMessage('');
    }
  };

  const addPart = () => {
    const id = `custom-part-${Date.now()}`;
    const part: BookPartMeta = {
      id,
      roman: `PART ${book.parts.length + 1}`,
      title: 'NEW PART',
      subtitle: '',
      epigraph: '',
    };
    updateBook((current) => ({ ...current, parts: [...current.parts, part] }));
  };

  const removePart = (id: string) => {
    if (book.chapters.some((chapter) => chapter.partId === id)) {
      setError('Move this part’s chapters to another part before deleting it.');
      return;
    }
    if (!window.confirm('Delete this book part?')) return;
    updateBook((current) => ({
      ...current,
      parts: current.parts.filter((part) => part.id !== id),
    }));
  };

  const addMilestone = () => {
    const milestone: TimelineMilestone = {
      dateLabel: 'New date',
      title: 'New milestone',
      detail: '',
      confirmed: false,
    };
    updateBook((current) => ({ ...current, timeline: [...current.timeline, milestone] }));
  };

  const addChapter = () => {
    const firstPart = book.parts[0];
    if (!firstPart) {
      setError('Add a book part before creating a chapter.');
      setActiveSection('parts');
      return;
    }
    const chapter: AutobiographyChapter = {
      id: `chapter-${Date.now()}`,
      number: Math.max(0, ...book.chapters.map((item) => item.number)) + 1,
      partId: firstPart.id,
      partLabel: firstPart.roman + ' — ' + firstPart.title,
      title: 'New chapter',
      timeframe: '',
      hook: '',
      paragraphs: [''],
      quote: '',
      reflection: '',
      whatILearned: '',
      nextChapterPrompt: '',
      imageUrl: '',
      imageCaption: '',
      imageAlt: '',
    };
    updateBook((current) => ({ ...current, chapters: [...current.chapters, chapter] }));
    setSelectedChapterId(chapter.id);
  };

  const removeChapter = (chapter: AutobiographyChapter) => {
    if (!window.confirm(`Delete “${chapter.title}”? This cannot be undone.`)) return;
    updateBook((current) => ({
      ...current,
      chapters: current.chapters.filter((item) => item.id !== chapter.id),
    }));
    setSelectedChapterId(book.chapters.find((item) => item.id !== chapter.id)?.id ?? '');
  };

  const moveChapter = (id: string, direction: -1 | 1) => {
    updateBook((current) => {
      const currentIndex = current.chapters.findIndex((chapter) => chapter.id === id);
      const targetIndex = currentIndex + direction;
      if (currentIndex < 0 || targetIndex < 0 || targetIndex >= current.chapters.length) {
        return current;
      }
      const chapters = [...current.chapters];
      [chapters[currentIndex], chapters[targetIndex]] = [
        chapters[targetIndex],
        chapters[currentIndex],
      ];
      return { ...current, chapters };
    });
  };

  const stats = [
    { label: 'Book parts', value: book.parts.length, icon: Layers },
    { label: 'Timeline entries', value: book.timeline.length, icon: CalendarDays },
    { label: 'Chapters', value: book.chapters.length, icon: BookText },
  ];

  return (
    <main className="min-h-screen bg-[#f7f5f0] pt-20 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/story"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-stone-700 transition hover:bg-stone-100"
              aria-label="Back to story"
            >
              <ArrowLeft size={18} />
            </Link>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                Book studio
              </p>
              <p className="text-sm text-stone-500">Manage your autobiography</p>
            </div>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 sm:flex-none"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Export</span>
            </button>
            <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50 sm:flex-none">
              <Upload size={16} />
              <span className="hidden sm:inline">Import</span>
              <input className="sr-only" type="file" accept="application/json,.json" onChange={handleImport} />
            </label>
            <button
              type="button"
              onClick={handleSave}
              disabled={!isReady || !hasChanges}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-45 sm:flex-none"
            >
              <Save size={16} />
              Save
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8 lg:px-8 lg:py-10">
        <aside className="min-w-0">
          <nav
            aria-label="Admin sections"
            className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-6 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {sections.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveSection(id)}
                className={`inline-flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-3 text-sm font-medium transition lg:w-full ${
                  activeSection === id
                    ? 'bg-stone-900 text-white shadow-sm'
                    : 'bg-white text-stone-600 hover:bg-stone-100'
                }`}
              >
                <Icon size={17} />
                {label}
              </button>
            ))}
            <div className="hidden rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-950 lg:block">
              Changes are stored in this browser only. Export a backup before clearing
              browser data or switching devices.
            </div>
          </nav>
        </aside>

        <div className="min-w-0">
          <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950 lg:hidden">
            Browser-only storage: changes apply to this browser. Export a JSON backup
            to move them to another device.
          </div>

          {error && (
            <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {error}
            </div>
          )}
          {message && (
            <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
              {message}
            </div>
          )}

          {activeSection === 'overview' && (
            <section>
              <SectionHeading
                eyebrow="Your content"
                title="Autobiography dashboard"
                description="Edit every piece of the digital book, from its cover and dedication to each chapter and timeline milestone."
              />
              <div className="grid gap-4 sm:grid-cols-3">
                {stats.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-stone-500">{label}</p>
                      <Icon size={18} className="text-amber-800" />
                    </div>
                    <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">Currently editing</p>
                <h2 className="mt-2 text-xl font-semibold">{book.metadata.title}</h2>
                <p className="mt-1 text-sm text-stone-500">By {book.metadata.author}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="button" onClick={() => setActiveSection('chapters')} className="rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700">
                    Manage chapters
                  </button>
                  <button type="button" onClick={() => setActiveSection('book')} className="rounded-xl border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50">
                    Edit book details
                  </button>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'book' && (
            <section>
              <SectionHeading
                eyebrow="Book settings"
                title="Cover & book details"
                description="These details appear on the book cover and its opening pages."
              />
              <div className="grid gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:grid-cols-2 sm:p-6">
                {metadataFields.map(({ key, label, multiline }) => (
                  <div key={key} className={multiline ? 'sm:col-span-2' : ''}>
                    <Field
                      label={label}
                      value={book.metadata[key]}
                      onChange={(value) =>
                        updateBook((current) => ({
                          ...current,
                          metadata: { ...current.metadata, [key]: value },
                        }))
                      }
                      multiline={multiline}
                    />
                    {key === 'coverImageUrl' && book.metadata.coverImageUrl && (
                      <div className="mt-3 flex items-center gap-3 rounded-xl bg-stone-50 p-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={book.metadata.coverImageUrl} alt={book.metadata.coverImageAlt} className="h-16 w-24 rounded-lg object-cover" />
                        <span className="inline-flex items-center gap-2 text-xs text-stone-500"><ImageIcon size={14} /> Cover preview</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {activeSection === 'parts' && (
            <section>
              <SectionHeading
                eyebrow="Book structure"
                title="Parts"
                description="Organize the book into parts and edit each part’s title, subtitle, Roman numeral, and epigraph."
                action={
                  <button type="button" onClick={addPart} className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700">
                    <Plus size={16} /> Add part
                  </button>
                }
              />
              <div className="space-y-4">
                {book.parts.map((part) => (
                  <article key={part.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h2 className="font-semibold">{part.roman || 'New part'}</h2>
                      <button type="button" onClick={() => removePart(part.id)} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50">
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {(['roman', 'title', 'subtitle', 'epigraph'] as const).map((field) => (
                        <div key={field} className={field === 'subtitle' || field === 'epigraph' ? 'sm:col-span-2' : ''}>
                          <Field
                            label={field[0].toUpperCase() + field.slice(1)}
                            value={part[field]}
                            onChange={(value) =>
                              updateBook((current) => ({
                                ...current,
                                parts: current.parts.map((item) =>
                                  item.id === part.id ? { ...item, [field]: value } : item,
                                ),
                                chapters:
                                  field === 'roman' || field === 'title'
                                    ? current.chapters.map((chapter) =>
                                        chapter.partId === part.id
                                          ? {
                                              ...chapter,
                                              partLabel: `${
                                                field === 'roman' ? value : part.roman
                                              } — ${
                                                field === 'title' ? value : part.title
                                              }`,
                                            }
                                          : chapter,
                                      )
                                    : current.chapters,
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                    {book.chapters.some((chapter) => chapter.partId === part.id) && (
                      <p className="mt-3 text-xs text-stone-500">This part contains chapters; move them before deleting it.</p>
                    )}
                  </article>
                ))}
                {book.parts.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-sm text-stone-500">
                    No parts yet. Add a part before creating chapters.
                  </div>
                )}
              </div>
            </section>
          )}

          {activeSection === 'timeline' && (
            <section>
              <SectionHeading
                eyebrow="Chronicle"
                title="Personal timeline"
                description="Add, remove, and edit the dated milestones shown in the book."
                action={
                  <button type="button" onClick={addMilestone} className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700">
                    <Plus size={16} /> Add entry
                  </button>
                }
              />
              <div className="space-y-4">
                {book.timeline.map((milestone, index) => (
                  <article key={index} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <h2 className="text-sm font-semibold text-stone-800">Milestone {index + 1}</h2>
                      <button
                        type="button"
                        onClick={() => updateBook((current) => ({ ...current, timeline: current.timeline.filter((_, itemIndex) => itemIndex !== index) }))}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50"
                      >
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {(['dateLabel', 'title', 'detail'] as const).map((field) => (
                        <div key={field} className={field === 'detail' ? 'sm:col-span-2' : ''}>
                          <Field
                            label={field === 'dateLabel' ? 'Date / period' : field[0].toUpperCase() + field.slice(1)}
                            value={milestone[field]}
                            onChange={(value) =>
                              updateBook((current) => ({
                                ...current,
                                timeline: current.timeline.map((entry, itemIndex) =>
                                  itemIndex === index ? { ...entry, [field]: value } : entry,
                                ),
                              }))
                            }
                            multiline={field === 'detail'}
                          />
                        </div>
                      ))}
                    </div>
                    <label className="mt-4 inline-flex cursor-pointer items-center gap-2 text-sm text-stone-700">
                      <input
                        type="checkbox"
                        checked={milestone.confirmed}
                        onChange={(event) =>
                          updateBook((current) => ({
                            ...current,
                            timeline: current.timeline.map((entry, itemIndex) =>
                              itemIndex === index ? { ...entry, confirmed: event.target.checked } : entry,
                            ),
                          }))
                        }
                        className="h-4 w-4 accent-amber-800"
                      />
                      Confirmed milestone
                    </label>
                  </article>
                ))}
              </div>
            </section>
          )}

          {activeSection === 'chapters' && (
            <section>
              <SectionHeading
                eyebrow="Manuscript"
                title="Chapters"
                description="Edit every chapter field, change chapter order, or add and remove chapters."
                action={
                  <button type="button" onClick={addChapter} className="inline-flex items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-stone-700">
                    <Plus size={16} /> Add chapter
                  </button>
                }
              />
              <div className="grid min-w-0 gap-4 xl:grid-cols-[250px_minmax(0,1fr)]">
                <div className="max-h-[70vh] space-y-2 overflow-y-auto rounded-2xl border border-stone-200 bg-white p-3">
                  {book.chapters.map((chapter, index) => (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setSelectedChapterId(chapter.id)}
                      className={`w-full rounded-xl px-3 py-3 text-left transition ${
                        chapter.id === selectedChapterId ? 'bg-stone-900 text-white' : 'hover:bg-stone-100'
                      }`}
                    >
                      <span className="block text-[11px] uppercase tracking-wider opacity-65">
                        {String(chapter.number).padStart(2, '0')} · Chapter {index + 1}
                      </span>
                      <span className="mt-1 block truncate text-sm font-medium">{chapter.title || 'Untitled chapter'}</span>
                    </button>
                  ))}
                  {book.chapters.length === 0 && <p className="p-3 text-sm text-stone-500">No chapters added yet.</p>}
                </div>

                {selectedChapter ? (
                  <article className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-semibold">Edit chapter</h2>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label="Move chapter up"
                          onClick={() => moveChapter(selectedChapter.id, -1)}
                          disabled={book.chapters[0]?.id === selectedChapter.id}
                          className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                        >
                          <ChevronUp size={18} />
                        </button>
                        <button
                          type="button"
                          aria-label="Move chapter down"
                          onClick={() => moveChapter(selectedChapter.id, 1)}
                          disabled={book.chapters[book.chapters.length - 1]?.id === selectedChapter.id}
                          className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 disabled:opacity-30"
                        >
                          <ChevronDown size={18} />
                        </button>
                        <button type="button" onClick={() => removeChapter(selectedChapter)} className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50">
                          <Trash2 size={15} /> Delete chapter
                        </button>
                      </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <Field label="Chapter ID" value={selectedChapter.id} onChange={(value) => updateChapter(selectedChapter.id, { id: value })} />
                      <Field label="Chapter number" type="number" value={String(selectedChapter.number)} onChange={(value) => updateChapter(selectedChapter.id, { number: Number(value) })} />
                      <label className="block text-sm font-medium text-stone-700 sm:col-span-2">
                        Book part
                        <select
                          className={inputClass}
                          value={selectedChapter.partId}
                          onChange={(event) => {
                            const part = book.parts.find((item) => item.id === event.target.value);
                            updateChapter(selectedChapter.id, {
                              partId: event.target.value,
                              partLabel: part ? `${part.roman} — ${part.title}` : selectedChapter.partLabel,
                            });
                          }}
                        >
                          {book.parts.map((part) => <option key={part.id} value={part.id}>{part.roman} — {part.title}</option>)}
                        </select>
                      </label>
                      {(
                        [
                          ['partLabel', 'Part label'],
                          ['title', 'Chapter title'],
                          ['timeframe', 'Timeframe'],
                          ['hook', 'Opening hook'],
                          ['quote', 'Featured quote'],
                          ['reflection', 'Reflection'],
                          ['whatILearned', 'What I learned'],
                          ['nextChapterPrompt', 'Closing prompt'],
                          ['imageUrl', 'Image URL'],
                          ['imageCaption', 'Image caption'],
                          ['imageAlt', 'Image description'],
                        ] as const
                      ).map(([field, label]) => (
                        <div key={field} className={['hook', 'quote', 'reflection', 'whatILearned', 'nextChapterPrompt', 'imageCaption'].includes(field) ? 'sm:col-span-2' : ''}>
                          <Field
                            label={label}
                            value={selectedChapter[field]}
                            onChange={(value) => updateChapter(selectedChapter.id, { [field]: value })}
                            multiline={['hook', 'quote', 'reflection', 'whatILearned', 'nextChapterPrompt', 'imageCaption'].includes(field)}
                          />
                        </div>
                      ))}
                      <div className="sm:col-span-2">
                        <Field
                          label="Story paragraphs (separate paragraphs with a blank line)"
                          value={selectedChapter.paragraphs.join('\n\n')}
                          onChange={(value) =>
                            updateChapter(selectedChapter.id, {
                              paragraphs: value.split(/\n\s*\n/).map((paragraph) => paragraph.trim()),
                            })
                          }
                          multiline
                        />
                      </div>
                    </div>
                  </article>
                ) : (
                  <div className="flex min-h-48 items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white p-6 text-center text-sm text-stone-500">
                    Select a chapter to edit, or add a new chapter.
                  </div>
                )}
              </div>
            </section>
          )}

          <div className="mt-5 flex items-center justify-between gap-3 text-xs text-stone-500">
            <span className="inline-flex items-center gap-1.5">
              {hasChanges ? <span className="h-2 w-2 rounded-full bg-amber-600" /> : <Check size={14} className="text-emerald-700" />}
              {hasChanges ? 'Unsaved changes' : 'All changes saved'}
            </span>
            <Link href="/story" className="font-medium text-amber-900 underline underline-offset-4">Preview story</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
