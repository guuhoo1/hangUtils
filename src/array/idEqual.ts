/**
 * 检查对象的指定属性是否等于目标值
 * 
 * @example
 * ```ts
 * const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]
 * 
 * // 用法1: 直接用默认属性 '_id' 查找
 * users.find(idEqual(1))
 * 
 * // 用法2: 指定属性名查找
 * users.find(idEqual('id', 1))
 * 
 * // 用法3: 柯里化
 * const findById = idEqual('id')
 * users.find(findById(1))
 * ```
 */
export function idEqual(
  propName: string = '_id',
  targetValue?: any
): (item: any) => boolean {
  return (item: any) => {
    if (targetValue === undefined) {
      return item[propName] === propName
    }
    return item[propName] === targetValue
  }
}

/**
 * 创建属性匹配器，先指定属性名，再指定目标值
 * 
 * @example
 * ```ts
 * const matchById = idEqualWithTarget('id')
 * users.find(matchById(1))
 * ```
 */
export function idEqualWithTarget(
  propName: string = '_id'
): (targetValue: any) => (item: any) => boolean {
  return (targetValue: any) => (item: any) => item[propName] === targetValue
}

/**
 * 柯里化的 idEqual
 */
export function idEqualCurried(
  propName: string = '_id'
): (targetValue: any) => (item: any) => boolean {
  return (targetValue: any) => (item: any) => item[propName] === targetValue
}