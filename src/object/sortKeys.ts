import { isPlainObject } from '../shared/is'

export function sortKeys<T extends Record<string, any>>(
  obj: T,
  compareFn?: (a: string, b: string) => number
): T {
  if (!isPlainObject(obj)) {
    return {} as T
  }

  const keys = Object.keys(obj).sort(compareFn)

  const result: Record<string, any> = {}
  for (const key of keys) {
    const value = obj[key]
    if (isPlainObject(value)) {
      result[key] = sortKeys(value, compareFn)
    } else if (Array.isArray(value)) {
      result[key] = value.map((item) =>
        isPlainObject(item) ? sortKeys(item, compareFn) : item
      )
    } else {
      result[key] = value
    }
  }

  return result as T
}