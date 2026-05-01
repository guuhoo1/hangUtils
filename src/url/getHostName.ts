import { isString } from '../shared/is'

export function getHostName(url: string = ''): string {
  const targetUrl = url || (typeof window !== 'undefined' ? window.location.href : '')

  if (!isString(targetUrl)) {
    return ''
  }

  try {
    const urlObj = new URL(targetUrl)
    return urlObj.hostname
  } catch {
    const match = targetUrl.match(/^(?:https?:\/\/)?(?:www\.)?([^\/]+)/)
    return match ? match[1] : ''
  }
}