import { isArray } from '../shared/is'

/**
 * 根据目标值是否存在，将其添加到列表或从列表中移除
 * @param item - 要添加或移除的项
 * @param list - 目标列表
 * @returns 新数组
 * @example
 * ```typescript
 * const state = ['one', 'two', 'three']
 * appendOrRemove('four', state) // ['one', 'two', 'three', 'four']
 * appendOrRemove('two', state)  // ['one', 'three']
 * ```
 */
export function appendOrRemove<T>(item: T, list: T[]): T[] {
  if (!isArray(list)) {
    return [item]
  }
  const index = list.indexOf(item)
  if (index === -1) {
    return [...list, item]
  }
  return list.filter((_, i) => i !== index)
}