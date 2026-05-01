import { isString } from '../shared/is'

export function getFileExt(filename: string): string {
  if (!isString(filename)) {
    return ''
  }

  const lastDotIndex = filename.lastIndexOf('.')
  if (lastDotIndex === -1 || lastDotIndex === 0) {
    return ''
  }

  return filename.slice(lastDotIndex + 1)
}