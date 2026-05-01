import { isArray, isFunction } from '../shared/is'

/**
 * 排除符合条件的数组元素（与 removeBy 功能相同）
 */
export function exclude<T>(
  predicate: (item: T) => boolean,
  array?: T[]
): T[] | ((array: T[]) => T[]) {
  if (!isFunction(predicate)) {
    return array || []
  }

  if (array !== undefined) {
    if (!isArray(array)) {
      return []
    }
    return array.filter((item) => !predicate(item))
  }

  return (arr: T[]) => {
    if (!isArray(arr)) {
      return []
    }
    return arr.filter((item) => !predicate(item))
  }
}

/**
 * 柯里化的 exclude
 */
export function excludeCurried<T>(
  predicate: (item: T) => boolean
): (array: T[]) => T[] {
  return (array: T[]) => {
    if (!isArray(array)) {
      return []
    }
    return array.filter((item) => !predicate(item))
  }
}