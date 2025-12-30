import { LANGUAGE_NAMES } from '../constants/languages'
import type { StringEntry } from '../types/xcstrings'
import { EditableCell } from './EditableCell'

interface StringsTableProps {
  entries: [string, StringEntry][]
  selectedLang: string
  onUpdateCell: (key: string, value: string) => void
  onUpdateComment: (key: string, comment: string) => void
}

export function StringsTable({
  entries,
  selectedLang,
  onUpdateCell,
  onUpdateComment
}: StringsTableProps) {
  return (
    <div className="table-container">
      <table className="strings-table">
        <thead>
          <tr>
            <th className="col-key">Key</th>
            <th className="col-translation">
              {LANGUAGE_NAMES[selectedLang] || selectedLang} ({selectedLang})
            </th>
            <th className="col-comment">Comment</th>
            <th className="col-state">State</th>
          </tr>
        </thead>
        <tbody>
          {entries.map(([key, entry]) => {
            const value = entry.localizations?.[selectedLang]?.stringUnit?.value || ''
            const state = entry.localizations?.[selectedLang]?.stringUnit?.state || ''

            return (
              <tr key={key}>
                <td className="cell-key">{key}</td>
                <td className="cell-translation">
                  <EditableCell
                    value={value}
                    onChange={v => onUpdateCell(key, v)}
                  />
                </td>
                <td className="cell-comment">
                  <EditableCell
                    value={entry.comment || ''}
                    onChange={c => onUpdateComment(key, c)}
                    placeholder="Add comment..."
                  />
                </td>
                <td className="cell-state">{state}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

