import { isString } from '../shared/is'

/**
 * 解析 URL 查询参数为对象
 * 
 * @example
 * ```ts
 * getQueryParams('https://example.com?page=2&q=test')
 * // → { page: '2', q: 'test' }
 * ```
 */
export function getQueryParams(url: string = ''): Record<string, string> {
  const targetUrl = url || (typeof window !== 'undefined' ? window.location.href : '')
  if (!isString(targetUrl)) {
    return {}
  }

  const queryString = targetUrl.split('?')[1] || ''
  if (!queryString) {
    return {}
  }

  const params: Record<string, string> = {}
  const pairs = queryString.split('&')

  for (const pair of pairs) {
    const [key, value] = pair.split('=')
    if (key) {
      params[decodeURIComponent(key)] = value ? decodeURIComponent(value) : ''
    }
  }

  return params
}