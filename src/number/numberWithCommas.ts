import { isNumber, isString } from '../shared/is'

/**
 * 数字添加千分位分隔符
 * 
 * @example
 * ```ts
 * numberWithCommas(1234567) // → '1,234,567'
 * numberWithCommas(1234.567, { decimalPlaces: 2 }) // → '1,234.57'
 * ```
 */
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