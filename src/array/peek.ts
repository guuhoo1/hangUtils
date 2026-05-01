/**
 * 查看值并返回原值，用于函数式管道调试
 * 
 * @example
 * ```ts
 * go(
 *   1,
 *   (x) => x + 1,
 *   (x) => peek('中间值:', x),
 *   (x) => x * 2
 * ) // → 4，同时输出 '中间值: 2'
 * ```
 */
export function peek<T>(
  label: string | undefined,
  value: T
): T {
  if (label !== undefined) {
    console.log(label, value)
  } else {
    console.log(value)
  }
  return value
}

/**
 * 带标签的 peek
 */
export function peekWithLabel<T>(label: string): (value: T) => T {
  return (value: T) => {
    console.log(label, value)
    return value
  }
}