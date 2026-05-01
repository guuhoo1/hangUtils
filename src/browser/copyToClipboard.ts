import { isString } from '../shared/is'

/**
 * 复制文本到剪贴板
 * @param val - 要复制的文本内容
 * @returns Promise
 * @example
 * ```typescript
 * copyToClipboard('要复制的文本').then(() => console.log('已复制'))
 * ```
 */
export async function copyToClipboard(val: string): Promise<void> {
  if (!isString(val)) {
    return
  }
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    await navigator.clipboard.writeText(val)
  } else {
    const textarea = document.createElement('textarea')
    textarea.value = val
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
  }
}