import { isString, isObject } from '../shared/is'

function kebabCase(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
}

/**
 * 根据条件动态生成 CSS 类名字符串
 * 
 * @example
 * ```ts
 * classNames('btn', 'btn-primary', { active: true, disabled: false })
 * // → 'btn btn-primary active'
 * ```
 */
export function classNames(...args: Array<string | Record<string, boolean | null | undefined> | undefined | null>): string {
  const classes: string[] = []

  for (const arg of args) {
    if (!arg) continue

    if (isString(arg)) {
      classes.push(arg)
    } else if (isObject(arg)) {
      for (const [key, value] of Object.entries(arg)) {
        if (value) {
          classes.push(key)
        }
      }
    }
  }

  return classes.join(' ')
}

/**
 * 类名工具，自动转换驼峰为 kebab-case
 * 
 * @example
 * ```ts
 * clsNms({ buttonActive: true, isDisabled: false })
 * // → 'button-active'
 * ```
 */
export function clsNms(
  ...args: Array<string | Record<string, boolean> | undefined | null>
): string | undefined {
  const classes: string[] = []

  for (const arg of args) {
    if (!arg) continue

    if (isString(arg)) {
      const trimmed = arg.trim()
      if (trimmed) {
        classes.push(trimmed)
      }
    } else if (isObject(arg)) {
      for (const [key, value] of Object.entries(arg)) {
        if (value) {
          classes.push(kebabCase(key))
        }
      }
    }
  }

  return classes.length > 0 ? classes.join(' ') : undefined
}