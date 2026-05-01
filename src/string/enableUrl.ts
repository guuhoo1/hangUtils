import { isString } from '../shared/is'

export function enableUrl(
  text: string,
  target: string = '',
  options: {
    protocols?: string[]
    attributes?: Record<string, string>
  } = {}
): string {
  if (!isString(text)) {
    return ''
  }

  const { protocols = ['http', 'https', 'mailto'], attributes = {} } = options

  const escapedText = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

  const protocolPattern = protocols
    .map((p) => (p === 'mailto' ? p : `${p}:\\/\\/`))
    .join('|')
  const urlPattern = new RegExp(`(${protocolPattern})[\\w\\-._~:/?#\\[\\]@!$&'()*+,;=%]+`, 'gi')

  const attrsString = Object.entries(attributes)
    .map(([key, value]) => `${key}="${value}"`)
    .join(' ')

  const targetAttr = target ? ` target="${target}"` : ''

  return escapedText.replace(urlPattern, (url) => {
    const href = url.startsWith('mailto:') ? url : url.replace(/^mailto:/i, 'mailto:')
    return `<a href="${href}"${targetAttr}${attrsString ? ' ' + attrsString : ''}>${url}</a>`
  })
}