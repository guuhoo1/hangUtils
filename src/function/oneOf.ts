import { isFunction, isArray } from '../shared/is'

/**
 * 条件匹配器，返回第一个匹配条件的值
 * 
 * @example
 * ```ts
 * const config = oneOf([
 *   [env === 'development', devConfig],
 *   [env === 'production', prodConfig]
 * ], defaultConfig)
 * ```
 */
export function oneOf<T>(
  conditions: Array<[any | (() => boolean), T]>,
  defaultValue?: T
): T | undefined {
  if (!isArray(conditions)) {
    return defaultValue
  }

  for (const [condition, value] of conditions) {
    const isMatch = isFunction(condition) ? condition() : condition
    if (isMatch) {
      return value
    }
  }

  return defaultValue
}