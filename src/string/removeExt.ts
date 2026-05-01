import { isString } from '../shared/is'

/**
 * 移除文件名的扩展名
 * 
 * @example
 * ```ts
 * removeExt('file.txt') // 'file'
 * removeExt('archive.tar.gz') // 'archive.tar'
 * removeExt('archive.tar.gz', { removeAll: true }) // 'archive'
 * removeExt('./src/index.ts', { keepPath: true }) // './src/index'
 * ```
 */
export function removeExt(
  filename: string,
  options: {
    keepPath?: boolean
    removeAll?: boolean
  } = {}
): string {
  const { keepPath = true, removeAll = false } = options

  if (!isString(filename)) {
    return ''
  }

  const lastSlashIndex = Math.max(
    filename.lastIndexOf('/'),
    filename.lastIndexOf('\\')
  )

  const pathPart = keepPath && lastSlashIndex !== -1 
    ? filename.slice(0, lastSlashIndex + 1) 
    : ''
  
  const namePart = lastSlashIndex !== -1 
    ? filename.slice(lastSlashIndex + 1) 
    : filename

  if (removeAll) {
    const firstDotIndex = namePart.indexOf('.')
    return pathPart + (firstDotIndex === -1 ? namePart : namePart.slice(0, firstDotIndex))
  }

  const lastDotIndex = namePart.lastIndexOf('.')
  return pathPart + (lastDotIndex === -1 ? namePart : namePart.slice(0, lastDotIndex))
}