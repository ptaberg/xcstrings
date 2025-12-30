import { LANGUAGE_NAMES } from '../constants/languages'

interface LanguagesListProps {
  languages: string[]
  selectedLang: string
  sourceLanguage: string
  onSelectLang: (lang: string) => void
  getCompletionPercentage: (lang: string) => number
}

export function LanguagesList({
  languages,
  selectedLang,
  sourceLanguage,
  onSelectLang,
  getCompletionPercentage
}: LanguagesListProps) {
  return (
    <div className="languages-list">
      {languages.map(lang => {
        const percentage = getCompletionPercentage(lang)
        const isSource = lang === sourceLanguage

        return (
          <div
            key={lang}
            className={`lang-item ${selectedLang === lang ? 'selected' : ''}`}
            onClick={() => onSelectLang(lang)}
          >
            <input
              type="checkbox"
              checked={selectedLang === lang}
              onChange={() => onSelectLang(lang)}
              readOnly
            />
            <span className="lang-name">{LANGUAGE_NAMES[lang] || lang}</span>
            {!isSource && <span className="lang-percent">{percentage}%</span>}
          </div>
        )
      })}
    </div>
  )
}

