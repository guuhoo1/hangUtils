import { isArray } from '../shared/is'

/**
 * 将嵌套数组扁平化
 * @param list - 输入数组
 * @param depth - 扁平化深度，默认为 Infinity
 * @returns 扁平化后的新数组
 * @example
 * ```typescript
 * flatten([1, [2, [3, [4]]]])     // [1, 2, 3, 4]
 * flatten([1, [2, [3, [4]]]], 1) // [1, 2, [3, [4]]]
 * ```
 */
export function flatten<T>(list: any[], depth: number = Infinity): T[] {
  if (!isArray(list)) {
    return []
  }
  return list.reduce((acc: T[], val: unknown) => {
    if (isArray(val) && depth > 0) {
      acc.push(...flatten<T>(val, depth - 1))
    } else {
      acc.push(val as T)
    }
    return acc
  }, [])
}