const globalSetTimeout = typeof setTimeout !== 'undefined' ? setTimeout : null

/**
 * 创建一个延迟指定时间的 Promise
 * 
 * @example
 * ```ts
 * await timer(1000) // 等待1秒
 * const result = await timer(1000, 'done') // 1秒后返回 'done'
 * ```
 */
export function timer<T = void>(ms: number, value?: T): Promise<T> {
  return new Promise((resolve) => {
    globalSetTimeout!(() => resolve(value as T), ms)
  })
}

/**
 * 延迟执行函数
 * 
 * @example
 * ```ts
 * await delay(() => console.log('hi'), 1000) // 1秒后打印
 * const result = await delay((a, b) => a + b, 500, 1, 2) // → 3
 * ```
 */
export function delay<T extends (...args: any[]) => any>(
  fn: T,
  ms: number,
  ...args: Parameters<T>
): Promise<ReturnType<T>> {
  return new Promise((resolve) => {
    globalSetTimeout!(() => {
      const result = fn(...args)
      resolve(result as ReturnType<T>)
    }, ms)
  })
}

/**
 * 确保函数只被执行一次
 * 
 * @example
 * ```ts
 * const init = onlyOneInvoke(() => console.log('Initialized'))
 * init() // → 'Initialized'
 * init() // 不执行
 * 
 * const count = onlyOneInvoke(() => ({ count: 1 }))
 * count() // → { count: 1 }
 * count() // → { count: 1 }
 * ```
 */
export function onlyOneInvoke<T extends (...args: any[]) => any>(fn: T): T {
  let called = false
  let result: ReturnType<T>

  return ((...args: Parameters<T>): ReturnType<T> => {
    if (!called) {
      called = true
      result = fn(...args)
    }
    return result!
  }) as T
}

/**
 * 生成指定长度的随机字符串
 * 
 * @example
 * ```ts
 * createRandomString() // → 'aB3xYz...'
 * createRandomString(8, { charset: '0123456789' }) // → '38492761'
 * createRandomString(4, { prefix: 'user_', suffix: '_temp' }) // → 'user_AbcD_temp'
 * ```
 */
export function createRandomString(
  length: number = 10,
  options: {
    charset?: string
    prefix?: string
    suffix?: string
  } = {}
): string {
  const {
    charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789',
    prefix = '',
    suffix = ''
  } = options

  let result = ''
  for (let i = 0; i < length; i++) {
    result += charset.charAt(Math.floor(Math.random() * charset.length))
  }
  return prefix + result + suffix
}