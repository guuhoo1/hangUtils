import { isString } from '../shared/is'

/**
 * 将字符串转换为蛇形命名
 * @param str - 输入字符串
 * @returns 蛇形命名字符串
 * @example
 * ```typescript
 * snakeCase('helloWorld')  // 'hello_world'
 * snakeCase('hello-world') // 'hello_world'
 * snakeCase('hello world') // 'hello_world'
 * ```
 */
export function snakeCase(str: string): string {
  if (!isString(str)) {
    return ''
  }
  return str
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/[-\s]+/g, '_')
    .toLowerCase()
}