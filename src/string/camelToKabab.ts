import { isString } from '../shared/is'

export function camelToKabab(
  str: string,
  options: {
    preserveCase?: boolean
  } = {}
): string {
  if (!isString(str)) {
    return ''
  }

  const { preserveCase = false } = options

  let result = str.replace(/([a-z])([A-Z])/g, '$1-$2')

  result = result.replace(/[-_\s]+/g, '-')

  if (!preserveCase) {
    result = result.toLowerCase()
  }

  return result
}