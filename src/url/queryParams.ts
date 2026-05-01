import { isObject, isString } from '../shared/is'
import { getQueryParams } from './getQueryParams'
import { queryObjToStr } from './queryObjToStr'

/**
 * 追加查询参数到 URL
 * 
 * @example
 * ```ts
 * appendQueryParams({ page: 2 }, 'https://example.com?q=test')
 * // → 'https://example.com?q=test&page=2'
 * ```
 */
export function appendQueryParams(
  params: Record<string, any>,
  url: string = ''
): string {
  if (!isObject(params)) {
    return url
  }

  const targetUrl = url || (typeof window !== 'undefined' ? window.location.href : '')
  if (!isString(targetUrl)) {
    return ''
  }

  const existingParams = getQueryParams(targetUrl)
  const mergedParams = { ...existingParams, ...params }

  const [baseUrl] = targetUrl.split('?')
  const queryString = queryObjToStr(mergedParams)

  return queryString ? `${baseUrl}?${queryString}` : baseUrl
}

/**
 * 分配查询参数（柯里化版本）
 * 
 * @example
 * ```ts
 * const updateQuery = assignQueryParams('https://example.com')
 * updateQuery({ page: 2 })
 * // → 'https://example.com?page=2'
 * ```
 */
export function assignQueryParams(url: string) {
  return (params: Record<string, any>): string => {
    if (!isObject(params)) {
      return url
    }

    if (!isString(url)) {
      return ''
    }

    const [baseUrl] = url.split('?')
    const queryString = queryObjToStr(params)

    return queryString ? `${baseUrl}?${queryString}` : baseUrl
  }
}

/**
 * 设置当前 URL 的查询参数并更新浏览器地址栏
 * 
 * @example
 * ```ts
 * setQueryParams({ page: 2 }) // 更新地址栏
 * setQueryParams({ page: 3 }, { replace: true }) // 不添加历史记录
 * ```
 */
export function setQueryParams(
  params: Record<string, any>,
  options: {
    replace?: boolean
    merge?: boolean
  } = {}
): void {
  const { replace = false, merge = true } = options

  if (!isObject(params)) {
    return
  }

  if (typeof window === 'undefined') {
    return
  }

  const existingParams = merge ? getQueryParams() : {}
  const mergedParams = { ...existingParams, ...params }

  for (const key of Object.keys(mergedParams)) {
    if (mergedParams[key] === null || mergedParams[key] === undefined) {
      delete mergedParams[key]
    }
  }

  const queryString = queryObjToStr(mergedParams)
  const newUrl = queryString
    ? `${window.location.pathname}?${queryString}`
    : window.location.pathname

  if (replace) {
    window.history.replaceState(null, '', newUrl)
  } else {
    window.history.pushState(null, '', newUrl)
  }
}