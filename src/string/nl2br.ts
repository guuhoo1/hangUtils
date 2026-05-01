import { isString } from '../shared/is'

export function nl2br(
  text: string,
  options: {
    isXhtml?: boolean
    replaceWith?: string
  } = {}
): string {
  if (!isString(text)) {
    return ''
  }

  const { isXhtml = true, replaceWith } = options

  const brTag = replaceWith !== undefined ? replaceWith : (isXhtml ? '<br />' : '<br>')

  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\r\n/g, brTag)
    .replace(/\r/g, brTag)
    .replace(/\n/g, brTag)
}