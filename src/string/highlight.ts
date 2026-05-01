import { isString } from '../shared/is'

export function highlight(
  searchText: string | RegExp,
  text: string,
  options: {
    tag?: string
    className?: string
    caseSensitive?: boolean
  } = {}
): string {
  if (!isString(text)) {
    return ''
  }

  const { tag = 'mark', className = '', caseSensitive = false } = options

  if (!isString(searchText) && !(searchText instanceof RegExp)) {
    return text
  }

  const flags = caseSensitive ? 'g' : 'gi'
  const pattern = searchText instanceof RegExp
    ? new RegExp(searchText.source, searchText.flags.includes('g') ? searchText.flags : searchText.flags + 'g')
    : new RegExp(escapeRegExp(searchText), flags)

  const escapedText = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  const classAttr = className ? ` class="${className}"` : ''

  return escapedText.replace(pattern, (match) => {
    return `<${tag}${classAttr}>${match}</${tag}>`
  })
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}