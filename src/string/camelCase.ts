import { isString } from '../shared/is'

/**
 * 将字符串转换为驼峰命名
 * @param str - 输入字符串
 * @returns 驼峰命名字符串
 * @example
 * ```typescript
 * camelCase('hello_world')    // 'helloWorld'
 * camelCase('hello-world')    // 'helloWorld'
 * camelCase('hello world')    // 'helloWorld'
 * ```
 */
export function camelCase(str: string): string {
  if (!isString(str)) {
    return ''
  }
  return str
    .replace(/[-_\s]+(.)?/g, (_, char) => (char ? char.toUpperCase() : ''))
    .replace(/^(.)/, (char) => char.toLowerCase())
}