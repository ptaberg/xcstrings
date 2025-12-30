import { useState, useEffect, useMemo, useCallback } from 'react'
import type { XCStringsData } from '../types/xcstrings'
import { fetchData, saveData } from '../api/xcstrings'
import { getAllLanguages, getCompletionPercentage } from '../utils/language'

export function useXCStrings() {
  const [data, setData] = useState<XCStringsData | null>(null)
  const [selectedLang, setSelectedLang] = useState<string>('en')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    fetchData().then(setData)
  }, [])

  const languages = useMemo(() => getAllLanguages(data), [data])

  const getCompletion = useCallback((lang: string) =>
    getCompletionPercentage(data, lang), [data]
  )

  const filteredEntries = useMemo(() => {
    if (!data) return []
    return Object.entries(data.strings).filter(([key]) =>
      key.toLowerCase().includes(filter.toLowerCase())
    )
  }, [data, filter])

  const updateCell = async (key: string, value: string) => {
    if (!data) return

    const newData = { ...data }
    if (!newData.strings[key].localizations) {
      newData.strings[key].localizations = {}
    }
    if (!newData.strings[key].localizations![selectedLang]) {
      newData.strings[key].localizations![selectedLang] = { stringUnit: {} }
    }

    newData.strings[key].localizations![selectedLang].stringUnit!.value = value
    newData.strings[key].localizations![selectedLang].stringUnit!.state = 'translated'

    setData(newData)
    await saveData(newData)
  }

  const updateComment = async (key: string, comment: string) => {
    if (!data) return

    const newData = { ...data }
    newData.strings[key].comment = comment

    setData(newData)
    await saveData(newData)
  }

  return {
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
  }
}

