import { isString } from '../shared/is'

/**
 * 下载文件到本地
 * @param options - 下载配置
 * @param options.uri - 要下载的文件 URL
 * @param options.name - 下载后保存的文件名
 * @param options.headers - 可选的请求头
 * @returns Promise
 * @example
 * ```typescript
 * download({ uri: 'https://example.com/file.pdf', name: 'file.pdf' })
 *   .then(() => console.log('下载成功'))
 * ```
 */
export async function download(options: {
  uri: string
  name: string
  headers?: Record<string, string>
}): Promise<void> {
  const { uri, name, headers } = options

  if (!isString(uri) || !isString(name)) {
    return
  }

  const response = await fetch(uri, { headers })
  const blob = await response.blob()
  const url = URL.createObjectURL(blob)

  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()

  setTimeout(() => URL.revokeObjectURL(url), 100)
}