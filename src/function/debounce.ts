import type { AnyFunction } from '../shared/type'
import { DEFAULT_DELAY } from '../shared/constant'

/**
 * 防抖函数，延迟执行直到停止调用后指定时间
 * @param fn - 要防抖的函数
 * @param wait - 延迟时间（毫秒）
 * @returns 防抖处理后的函数
 * @example
 * ```typescript
 * const handleInput = debounce((value: string) => {
 *   console.log('Search for:', value)
 * }, 500)
 * ```
 */
export function debounce<T extends AnyFunction>(
  fn: T,
  wait: number = DEFAULT_DELAY
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null

  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn(...args)
      timer = null
    }, wait)
  }
}