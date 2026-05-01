import type { AnyFunction } from '../shared/type'

/**
 * 确保函数只被调用一次
 * @param fn - 只执行一次的函数
 * @returns 包装后的函数
 * @example
 * ```typescript
 * const init = once(() => {
 *   console.log('Initialized!')
 * })
 * init() // 'Initialized!'
 * init() // 不执行
 * ```
 */
export function once<T extends AnyFunction>(fn: T): T {
  let called = false
  let result: ReturnType<T>

  return ((...args: Parameters<T>) => {
    if (!called) {
      called = true
      result = fn(...args)
    }
    return result
  }) as T
}