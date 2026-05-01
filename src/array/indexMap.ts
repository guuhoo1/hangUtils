import { isArray, isFunction } from '../shared/is'

/**
 * 带索引的映射，可直接使用或柯里化
 * 
 * @example
 * ```ts
 * const items = ['a', 'b', 'c']
 * 
 * // 直接使用
 * indexMap((item, i) => `${i}:${item}`, items)
 * // → ['0:a', '1:b', '2:c']
 * 
 * // 柯里化
 * const numberItems = indexMap((item, i) => `${i}:${item}`)
 * numberItems(items)
 * ```
 */
export function indexMap<T, U>(
  mapper: (value: T, index: number, array: T[]) => U,
  array?: T[]
): U[] | ((array: T[]) => U[]) {
  if (!isFunction(mapper)) {
    return []
  }

  if (array !== undefined) {
    if (!isArray(array)) {
      return []
    }
    return array.map(mapper)
  }

  return (arr: T[]) => {
    if (!isArray(arr)) {
      return []
    }
    return arr.map(mapper)
  }
}