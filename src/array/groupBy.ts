import { isArray, isFunction } from '../shared/is'

/**
 * 根据 key 函数对数组元素进行分组
 * @param list - 输入数组
 * @param keyFn - 分组键的提取函数
 * @returns 分组后的对象
 * @example
 * ```typescript
 * groupBy(['one', 'two', 'three'], (s) => s.length)
 * // { '3': ['one', 'two'], '5': ['three'] }
 * ```
 */
export function groupBy<T, K extends string | number>(
  list: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  if (!isArray(list) || !isFunction(keyFn)) {
    return {} as Record<K, T[]>
  }
  return list.reduce((acc, item) => {
    const key = keyFn(item)
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(item)
    return acc
  }, {} as Record<K, T[]>)
}