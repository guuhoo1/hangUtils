import { isNumber } from '../shared/is'
import { DEFAULT_MAX_RETRIES } from '../shared/constant'

const globalSetTimeout = typeof setTimeout !== 'undefined' ? setTimeout : null

/**
 * 延迟指定时间
 * 
 * @example
 * ```ts
 * await sleep() // 等待默认 300ms
 * await sleep(1000) // 等待 1 秒
 * ```
 */
export async function sleep(ms: number = 300): Promise<void> {
  if (!isNumber(ms) || ms < 0) {
    return
  }
  return new Promise(resolve => globalSetTimeout!(resolve, ms))
}

/**
 * 重试异步函数直到成功或达到最大重试次数
 * 
 * @example
 * ```ts
 * await retry(fetchData, { 
 *   maxRetries: 3, 
 *   delay: 1000,
 *   onRetry: (error, attempt) => console.log(`重试第 ${attempt} 次: ${error.message}`
 * })
 * ```
 */
export async function retry<T>(
  fn: () => Promise<T>,
  options: {
    maxRetries?: number
    delay?: number
    onRetry?: (error: Error, attempt: number) => void
  } = {}
): Promise<T> {
  const {
    maxRetries = DEFAULT_MAX_RETRIES,
    delay = 300,
    onRetry
  } = options

  let lastError: Error

  for (let attempt = 1; attempt <= maxRetries + 1; attempt++) {
    try {
      return await fn()
    } catch (error) {
      lastError = error as Error
      if (attempt <= maxRetries && onRetry) {
        onRetry(lastError, attempt)
      }
      if (attempt < maxRetries + 1) {
        await sleep(delay)
      }
    }
  }

  throw lastError!
}