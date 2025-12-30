import './App.css'
import { useXCStrings } from './hooks/useXCStrings'
import { LanguagesList } from './components/LanguagesList'
import { StringsTable } from './components/StringsTable'

function App() {
  const {
    data,
    selectedLang,
    setSelectedLang,
    filter,
    setFilter,
    languages,
    getCompletion,
    filteredEntries,
    updateCell,
    updateComment
  } = useXCStrings()

  if (!data) return <div style={{ padding: '20px' }}>Loading...</div>

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <button className="icon-btn">+</button>
          <button className="icon-btn">−</button>
        </div>
        <LanguagesList
          languages={languages}
          selectedLang={selectedLang}
          sourceLanguage={data.sourceLanguage}
          onSelectLang={setSelectedLang}
          getCompletionPercentage={getCompletion}
        />
      </aside>

      <main className="main-content">
        <div className="toolbar">
          <button className="icon-btn">⍝</button>
          <input
            type="text"
            placeholder="Filter"
            className="filter-input"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </div>

        <StringsTable
          entries={filteredEntries}
          selectedLang={selectedLang}
          onUpdateCell={updateCell}
          onUpdateComment={updateComment}
        />
      </main>
    </div>
  )
}

export default App
