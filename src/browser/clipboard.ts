export async function textFromClipboard(): Promise<string> {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    return await navigator.clipboard.readText()
  }
  if (typeof document !== 'undefined') {
    const textarea = document.createElement('textarea')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('paste')
    const text = textarea.value
    document.body.removeChild(textarea)
    return text
  }
  return ''
}

export async function loadJs(
  url: string,
  options: {
    async?: boolean
    defer?: boolean
    attributes?: Record<string, string>
  } = {}
): Promise<void> {
  const { async = true, defer = false, attributes = {} } = options

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = url
    script.async = async
    script.defer = defer

    for (const [key, value] of Object.entries(attributes)) {
      script.setAttribute(key, value)
    }

    script.onload = () => resolve()
    script.onerror = () => reject(new Error(`Failed to load script: ${url}`))

    document.head.appendChild(script)
  })
}