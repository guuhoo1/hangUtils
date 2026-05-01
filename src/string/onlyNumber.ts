export function onlyNumber(
  event: Event,
  options: {
    allowDecimal?: boolean
    allowNegative?: boolean
    maxLength?: number
  } = {}
): void {
  const { allowDecimal = false, allowNegative = false, maxLength } = options

  const input = event.target as HTMLInputElement
  const value = input.value

  if (maxLength && value.length >= maxLength) {
    event.preventDefault()
    return
  }

  const allowedKeys = [
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
    'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
    'Home', 'End', 'Delete', 'Backspace', 'Tab', 'Enter'
  ]

  if (allowDecimal) {
    allowedKeys.push('.')
  }
  if (allowNegative) {
    allowedKeys.push('-')
  }

  const key = (event as any).key

  if (allowedKeys.includes(key)) {
    return
  }

  if (key && !/^[0-9]$/.test(key) && !allowedKeys.includes(key)) {
    event.preventDefault()
  }

  if (key === '.' && allowDecimal && value.includes('.')) {
    event.preventDefault()
  }

  if (key === '-' && allowNegative && value.includes('-')) {
    event.preventDefault()
  }
}