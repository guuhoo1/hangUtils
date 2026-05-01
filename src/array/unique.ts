import { isArray } from '../shared/is'

/**
 * 去除数组中的重复项
 * @param list - 输入数组
 * @returns 去重后的新数组
 * @example
 * ```typescript
 * unique([1, 2, 2, 3, 3, 3]) // [1, 2, 3]
 * ```
 */
export function unique<T>(list: T[]): T[] {
  if (!isArray(list)) {
    return []
  }
  return [...new Set(list)]
}