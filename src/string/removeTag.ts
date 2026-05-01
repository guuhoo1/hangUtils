import { isString } from '../shared/is'

export function removeTag(
  html: string,
  options: {
    allowedTags?: string[]
    replaceWith?: string
  } = {}
): string {
  if (!isString(html)) {
    return ''
  }

  const { allowedTags = [], replaceWith = '' } = options

  let result = html

  const tagPattern = /<(\/?)(\w+)[^>]*>/gi

  result = result.replace(tagPattern, (match, _isClosing, tagName) => {
    const lowerTag = tagName.toLowerCase()
    if (allowedTags.map((t) => t.toLowerCase()).includes(lowerTag)) {
      return match
    }
    return replaceWith
  })

  return result
}