import { isFunction } from '../shared/is'

/**
 * 打印扁平化的调试信息，自动将对象转为 JSON 字符串
 * 
 * @example
 * ```ts
 * const user = { id: 1, name: 'Alice' }
 * flatLog('User:', user)
 * // 控制台输出: User: {"id":1,"name":"Alice"}
 * 
 * flatLog(function example() {
 * // 控制台输出: function example() { ... }
 * ```
 */
export function flatLog(...args: any[]): void {
  for (const arg of args) {
    if (isFunction(arg)) {
      console.log(arg.toString())
    } else if (typeof arg === 'object' && arg !== null) {
      console.log(JSON.stringify(arg))
    } else {
      console.log(arg)
    }
  }
}