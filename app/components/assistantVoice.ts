// SpeechSynthesisVoice exposes a name and locale, but no gender field.
const femaleName = /\b(female|sonia|libby|hazel|susan|samantha|karen|moira|zira|aria|jenny|ava|emma|sara|natasha|heera|neerja|veena|raveena|aditi|swara|kalpana|lekha)\b|(?:^|[-_])f\d+(?:$|[-_])/i;

export function selectAssistantVoice(voices: SpeechSynthesisVoice[], text: string) {
  const hindi = /[\u0900-\u097f]/.test(text);
  const locales = hindi ? ['hi-IN', 'en-IN', 'en-GB'] : ['en-GB', 'en-IN', 'en-US'];
  const matches = voices.filter(v => /^(en|hi)([-_]|$)/i.test(v.lang));
  const preferred = matches.filter(v => femaleName.test(v.name));
  for (const pool of [preferred, matches]) {
    for (const locale of locales) {
      const voice = pool.find(v => v.lang.replace('_', '-').toLowerCase() === locale.toLowerCase());
      if (voice) return voice;
    }
    const english = pool.find(v => /^en/i.test(v.lang));
    if (english) return english;
  }
  return null;
}
