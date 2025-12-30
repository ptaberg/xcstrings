import { useState, useEffect } from 'react'

interface EditableCellProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function EditableCell({ value, onChange, placeholder = '' }: EditableCellProps) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(value)

  useEffect(() => {
    setText(value)
  }, [value])

  const handleBlur = () => {
    setEditing(false)
    if (text !== value) {
      onChange(text)
    }
  }

  if (editing) {
    return (
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={e => e.key === 'Enter' && handleBlur()}
        autoFocus
        className="cell-input"
      />
    )
  }

  return (
    <div className="cell-display" onClick={() => setEditing(true)}>
      {value || <span className="placeholder">{placeholder}</span>}
    </div>
  )
}

