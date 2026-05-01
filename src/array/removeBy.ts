import { isArray, isFunction } from '../shared/is'

/**
 * 根据条件移除数组元素
 * 
 * @example
 * ```ts
 * const users = [{ id: 1, active: true }, { id: 2, active: false }]
 * 
 * // 直接使用
 * removeBy(u => !u.active, users)
 * // → [{ id: 1, active: true }]
 * 
 * // 柯里化用法
 * const removeInactive = removeBy(u => !u.active)
 * removeInactive(users)
 * ```
 */
export function removeBy<T>(
  predicate: (item: T) => boolean,
  array?: T[]
): T[] | ((arr: T[]) => T[]) {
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
 * 柯里化的 removeBy
 */
export function removeByCurried<T>(
  predicate: (item: T) => boolean
): (array: T[]) => T[] {
  return (array: T[]) => {
    if (!isArray(array)) {
      return []
    }
    return array.filter((item) => !predicate(item))
  }
}