import type { AnyFunction } from '../shared/type'
import { DEFAULT_DELAY } from '../shared/constant'

/**
 * 节流函数，限制函数调用频率
 * @param fn - 要节流的函数
 * @param wait - 间隔时间（毫秒）
 * @returns 节流处理后的函数
 * @example
 * ```typescript
 * const handleScroll = throttle(() => {
 *   console.log('Scrolling...')
 * }, 200)
 * ```
 */
export function throttle<T extends AnyFunction>(
  fn: T,
  wait: number = DEFAULT_DELAY
): (...args: Parameters<T>) => void {
  let lastTime: number | null = null
  let timer: ReturnType<typeof setTimeout> | null = null

  return (...args: Parameters<T>) => {
    const now = Date.now()

    if (lastTime === null) {
      fn(...args)
      lastTime = now
      return
    }

    const remaining = wait - (now - lastTime)

    if (remaining <= 0 || remaining > wait) {
      if (timer) {
        clearTimeout(timer)
        timer = null
      }
      fn(...args)
      lastTime = now
    } else if (!timer) {
      timer = setTimeout(() => {
        fn(...args)
        lastTime = Date.now()
        timer = null
      }, remaining)
    }
  }
}