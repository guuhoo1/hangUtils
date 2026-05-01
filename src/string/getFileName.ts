import { isString } from '../shared/is'

export function getFileName(
  filepath: string,
  withExtension: boolean = false
): string {
  if (!isString(filepath)) {
    return ''
  }

  const cleanedPath = filepath.replace(/\\/g, '/')
  const lastSlashIndex = cleanedPath.lastIndexOf('/')
  const fileNameWithExt = lastSlashIndex === -1 
    ? cleanedPath 
    : cleanedPath.slice(lastSlashIndex + 1)

  if (withExtension) {
    return fileNameWithExt
  }

  const lastDotIndex = fileNameWithExt.lastIndexOf('.')
  return lastDotIndex === -1 ? fileNameWithExt : fileNameWithExt.slice(0, lastDotIndex)
}