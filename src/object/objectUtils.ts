import { isObject, isPlainObject, isArray } from '../shared/is'

/**
 * 从对象中选取指定键的属性
 * 
 * @example
 * ```ts
 * const user = { id: 1, name: 'Alice', age: 25 }
 * pick(user, ['id', 'name']) // → { id: 1, name: 'Alice' }
 * ```
 */
export function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Pick<T, K> {
  if (!isPlainObject(obj) || !isArray(keys)) {
    return {} as Pick<T, K>
  }
  return keys.reduce((acc, key) => {
    if (key in obj) {
      acc[key] = obj[key]
    }
    return acc
  }, {} as Pick<T, K>)
}

/**
 * 从对象中排除指定键的属性
 * 
 * @example
 * ```ts
 * const user = { id: 1, name: 'Alice', password: '123' }
 * omit(user, ['password']) // → { id: 1, name: 'Alice' }
 * ```
 */
export function omit<T extends object, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> {
  if (!isPlainObject(obj) || !isArray(keys)) {
    return obj as Omit<T, K>
  }
  const keySet = new Set(keys as string[])
  return Object.keys(obj).reduce((acc, key) => {
    if (!keySet.has(key)) {
      (acc as any)[key] = (obj as any)[key]
    }
    return acc
  }, {} as Omit<T, K>)
}

/**
 * 深拷贝对象或数组
 */
export function deepClone<T>(obj: T): T {
  if (!isObject(obj)) {
    return obj
  }

  if (Array.isArray(obj)) {
    return obj.map(item => deepClone(item)) as unknown as T
  }

  return Object.keys(obj).reduce((acc, key) => {
    const value = (obj as any)[key]
    ;(acc as any)[key] = isObject(value) ? deepClone(value) : value
    return acc
  }, {} as T)
}