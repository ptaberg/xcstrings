import type { XCStringsData } from '../types/xcstrings'

export function getAllLanguages(data: XCStringsData | null): string[] {
  if (!data) return []
  const langs = new Set<string>([data.sourceLanguage])
  Object.values(data.strings).forEach(entry => {
    if (entry.localizations) {
      Object.keys(entry.localizations).forEach(lang => langs.add(lang))
    }
  })
  return Array.from(langs).sort()
}

export function getCompletionPercentage(data: XCStringsData | null, lang: string): number {
  if (!data) return 0
  const entries = Object.entries(data.strings)
  if (entries.length === 0) return 0

  const translated = entries.filter(([, entry]) => {
    const loc = entry.localizations?.[lang]
    return loc?.stringUnit?.value && loc.stringUnit.value.trim() !== ''
  }).length

  return Math.round((translated / entries.length) * 100)
}

