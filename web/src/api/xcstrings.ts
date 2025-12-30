import type { XCStringsData } from '../types/xcstrings'

export async function fetchData(): Promise<XCStringsData> {
  const response = await fetch('/api/data')
  return response.json()
}

export async function saveData(data: XCStringsData): Promise<void> {
  await fetch('/api/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
}

