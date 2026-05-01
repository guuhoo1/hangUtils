
/**
 * 检查值是否为字符串
 * @example
 * ```ts
 * isString('hello') // true
 * isString(123) // false
 * ```
 */
export function isString(value: unknown): value is string {
  return typeof value === 'string'
}

/**
 * 检查值是否为数字
 * @example
 * ```ts
 * isNumber(123) // true
 * isNumber(NaN) // false
 * ```
 */
export function isNumber(value: unknown): value is number {
  return typeof value === 'number' && !Number.isNaN(value)
}

/**
 * 检查值是否为布尔值
 */
export function isBoolean(value: unknown): value is boolean {
  return typeof value === 'boolean'
}

/**
 * 检查值是否为函数
 */
export function isFunction(value: unknown): value is Function {
  return typeof value === 'function'
}

/**
 * 检查值是否为数组
 */
export function isArray<T = unknown>(value: unknown): value is Array<T> {
  return Array.isArray(value)
}

/**
 * 检查值是否为对象类型
 */
export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * 检查值是否为普通对象
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (!isObject(value)) return false
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

/**
 * 检查值是否为 null
 */
export function isNull(value: unknown): value is null {
  return value === null
}

/**
 * 检查值是否为 undefined
 */
export function isUndefined(value: unknown): value is undefined {
  return value === undefined
}

/**
 * 检查值是否为空值
 * - 空字符串
 * - 空数组
 * - 空对象
 */
export function isEmpty(value: unknown): boolean {
  if (isArray(value) || isString(value)) {
    return value.length === 0
  }
  if (isObject(value)) {
    return Object.keys(value).length === 0
  }
  return true
}

/**
 * 检查值是否为 Promise
 */
export function isPromise<T = unknown>(value: unknown): value is Promise<T> {
  return value instanceof Promise
}

/**
 * 检查值是否为 null 或 undefined
 */
export function isNil(value: unknown): value is null | undefined {
  return isNull(value) || isUndefined(value)
}

/**
 * 检查值是否不为 null 或 undefined
 * 
 * @example
 * ```ts
 * isNotNil(null) // false
 * isNotNil(0) // true
 * isNotNil('') // true
 * 
 * data.filter(isNotNil)
 * ```
 */
export function isNotNil<T>(value: T | null | undefined): value is T {
  return !isNil(value)
}
