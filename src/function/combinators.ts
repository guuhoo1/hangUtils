import { isFunction } from '../shared/is'

/**
 * 逻辑或组合器，组合多个谓词函数
 * 
 * @example
 * ```ts
 * const isEven = n => n % 2 === 0
 * const isPositive = n => n > 0
 * const check = OR(isEven, isPositive)
 * check(3) // true
 * ```
 */
export function OR<T = any>(...predicates: Array<(arg: T) => boolean>) {
  return (arg: T): boolean => {
    for (const predicate of predicates) {
      if (isFunction(predicate) && predicate(arg)) {
        return true
      }
    }
    return false
  }
}

/**
 * 逻辑与组合器，组合多个谓词函数
 * 
 * @example
 * ```ts
 * const isValid = AND(hasMinLength, hasSpecialChar)
 * isValid(password) // true/false
 * ```
 */
export function AND<T = any>(...predicates: Array<(arg: T) => boolean>) {
  return (arg: T): boolean => {
    for (const predicate of predicates) {
      if (!isFunction(predicate) || !predicate(arg)) {
        return false
      }
    }
    return true
  }
}

/**
 * 函数管道，从左到右依次执行函数
 * 
 * @example
 * ```ts
 * // 立即执行模式
 * go(5, double, increment) // → 11
 * 
 * // 返回管道函数模式
 * const pipeline = go(double, increment)
 * pipeline(5) // → 11
 * ```
 */
export function go(...args: any[]): any {
  // 模式1: go(fn1, fn2) - 返回管道函数
  if (args.length > 0 && args.every(arg => isFunction(arg))) {
    const functions = args as Array<(arg: any) => any>
    return (initialValue: any) => {
      let result = initialValue
      for (const fn of functions) {
        if (isFunction(fn)) {
          result = fn(result)
        }
      }
      return result
    }
  }

  // 模式2: go(value, fn1, fn2) - 立即执行
  const [initialValue, ...functions] = args
  let result = initialValue
  for (const fn of functions) {
    if (isFunction(fn)) {
      result = fn(result)
    }
  }
  return result
}