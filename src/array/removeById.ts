import { isArray } from '../shared/is'

export function removeById<T extends Record<string, any>>(
  targetValue: any,
  propName: string = '_id',
  array?: T[]
): T[] {
  if (!isArray(array)) {
    return []
  }
  return array.filter((item) => item[propName] !== targetValue)
}

export function removeByIdCurried<T extends Record<string, any>>(
  targetValue: any,
  propName: string = '_id'
): (array: T[]) => T[] {
  return (array: T[]) => {
    if (!isArray(array)) {
      return []
    }
    return array.filter((item) => item[propName] !== targetValue)
  }
}