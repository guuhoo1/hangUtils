import { isNumber, isString } from '../shared/is'

export function random(min: number, max: number): number {
  if (!isNumber(min) || !isNumber(max)) {
    return 0
  }
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function clamp(num: number, min: number, max: number): number {
  if (!isNumber(num) || !isNumber(min) || !isNumber(max)) {
    return 0
  }
  return Math.min(Math.max(num, min), max)
}

export function numberWithCommas(
  number: number | string,
  options: {
    decimalPlaces?: number
    locale?: string
  } = {}
): string {
  const { decimalPlaces, locale = 'en-US' } = options

  if (isString(number)) {
    const parsed = parseFloat(number)
    if (isNaN(parsed)) {
      return number
    }
    number = parsed
  }

  if (!isNumber(number)) {
    return ''
  }

  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimalPlaces !== undefined ? decimalPlaces : undefined,
    maximumFractionDigits: decimalPlaces !== undefined ? decimalPlaces : undefined,
  })

  return formatter.format(number)
}