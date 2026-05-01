import { isArray, isFunction, isObject } from '../shared/is'

/**
 * 根据条件更新数组元素
 * 
 * @example
 * ```ts
 * const users = [{ id: 1, name: 'Alice' }]
 * 
 * // 直接使用：使用对象更新
 * updateBy(u => u.id === 1, { name: 'Alice Updated' }, users)
 * 
 * // 直接使用：使用函数更新
 * updateBy(u => u.id === 1, (u) => ({ name: u.name + ' Updated' }), users)
 * 
 * // 柯里化
 * const updateUser = updateBy(u => u.id === 1, { role: 'admin' })
 * updateUser(users)
 * ```
 */
export function updateBy<T extends Record<string, any>>(
  predicate: (item: T) => boolean,
  newValue: Partial<T> | ((item: T) => Partial<T>),
  array?: T[]
): T[] | ((arr: T[]) => T[]) {
  if (!isFunction(predicate)) {
    return array || []
  }

  const updateFn = (item: T): T => {
    if (isFunction(newValue)) {
      const updates = newValue(item)
      return { ...item, ...updates }
    }
    if (isObject(newValue)) {
      return { ...item, ...newValue }
    }
    return item
  }

  if (array !== undefined) {
    if (!isArray(array)) {
      return []
    }
    return array.map((item) => (predicate(item) ? updateFn(item) : item))
  }

  return (arr: T[]) => {
    if (!isArray(arr)) {
      return []
    }
    return arr.map((item) => (predicate(item) ? updateFn(item) : item))
  }
}

/**
 * 柯里化的 updateBy
 */
export function updateByCurried<T extends Record<string, any>>(
  predicate: (item: T) => boolean,
  newValue: Partial<T> | ((item: T) => Partial<T>)
): (array: T[]) => T[] {
  return (array: T[]) => {
    if (!isArray(array)) {
      return []
    }

    const updateFn = (item: T): T => {
      if (isFunction(newValue)) {
        const updates = newValue(item)
        return { ...item, ...updates }
      }
      if (isObject(newValue)) {
        return { ...item, ...newValue }
      }
      return item
    }

    return array.map((item) => (predicate(item) ? updateFn(item) : item))
  }
}