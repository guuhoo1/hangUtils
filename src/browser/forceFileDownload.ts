import { isString } from '../shared/is'

/**
 * 强制浏览器下载 Blob 数据为文件
 * @param blob - 要下载的文件数据（Blob 或 File 对象）
 * @param name - 下载后保存的文件名
 * @example
 * ```typescript
 * const blob = new Blob(['Hello'], { type: 'text/plain' })
 * forceFileDownload(blob, 'hello.txt')
 * ```
 */
export function forceFileDownload(blob: Blob, name: string): void {
  if (!blob || !isString(name)) {
    return
  }
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 100)
}