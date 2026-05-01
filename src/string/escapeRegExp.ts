import { isString } from '../shared/is'

export function escapeRegExp(str: string): string {
  if (!isString(str)) {
    return ''
  }
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}