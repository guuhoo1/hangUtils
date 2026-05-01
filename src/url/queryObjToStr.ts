import { isObject } from '../shared/is'

export function queryObjToStr(
  obj: Record<string, any>,
  options: {
    encode?: boolean
    sort?: boolean
  } = {}
): string {
  const { encode = true, sort = false } = options

  if (!isObject(obj)) {
    return ''
  }

  let keys = Object.keys(obj)

  if (sort) {
    keys = keys.sort()
  }

  const pairs: string[] = []

  for (const key of keys) {
    const value = obj[key]
    if (value === null || value === undefined) {
      continue
    }

    const encodedKey = encode ? encodeURIComponent(key) : key

    if (Array.isArray(value)) {
      for (const item of value) {
        const encodedValue = encode ? encodeURIComponent(String(item)) : String(item)
        pairs.push(`${encodedKey}=${encodedValue}`)
      }
    } else if (isObject(value)) {
      const nestedPairs: string[] = []
      for (const nestedKey of Object.keys(value)) {
        const nestedValue = (value as any)[nestedKey]
        const fullKey = `${encodedKey}[${nestedKey}]`
        const encodedValue = encode ? encodeURIComponent(String(nestedValue)) : String(nestedValue)
        nestedPairs.push(`${fullKey}=${encodedValue}`)
      }
      pairs.push(...nestedPairs)
    } else {
      const encodedValue = encode ? encodeURIComponent(String(value)) : String(value)
      pairs.push(`${encodedKey}=${encodedValue}`)
    }
  }

  return pairs.join('&')
}