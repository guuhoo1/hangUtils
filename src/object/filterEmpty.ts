import { isPlainObject } from '../shared/is'

export function filterEmpty<T extends Record<string, any>>(obj: T): Partial<T> {
  if (!isPlainObject(obj)) {
    return {}
  }

  const result: Partial<T> = {}

  for (const key of Object.keys(obj)) {
    const value = obj[key]
    if (value !== null && value !== undefined && value !== '') {
      result[key as keyof T] = value
    }
  }

  return result
}