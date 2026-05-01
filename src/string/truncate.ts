import { isString } from '../shared/is'

/**
 * 截断字符串并在末尾添加省略号
 * @param str - 输入字符串
 * @param maxLength - 最大长度
 * @param suffix - 省略符，默认为 '...'
 * @returns 截断后的字符串
 * @example
 * ```typescript
 * truncate('Hello World', 5)        // 'Hello...'
 * truncate('Hello World', 5, '>>>')  // 'Hello>>>'
 * ```
 */
export function truncate(
  str: string,
  maxLength: number,
  suffix: string = '...'
): string {
  if (!isString(str)) {
    return ''
  }
  if (maxLength < 0) {
    return ''
  }
  if (str.length <= maxLength) {
    return str
  }
  return str.slice(0, maxLength) + suffix
}