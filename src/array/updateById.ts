import { isArray, isFunction, isObject } from '../shared/is'

export function updateById<T extends Record<string, any>>(
  targetValue: any,
  propName: string = '_id',
  newValue?: Partial<T> | ((item: T) => Partial<T>)
): T[] | ((array: T[]) => T[]) {
  if (newValue === undefined) {
    return (array: T[]) => {
      if (!isArray(array)) {
        return []
      }
      return array.map((item) =>
        item[propName] === targetValue ? { ...item, [propName]: targetValue } : item
      )
    }
  }

  return (array: T[]) => {
    if (!isArray(array)) {
      return []
    }

    const updateFn = (item: T): T => {
      if (isFunction(newValue)) {
        const updates = newValue(item)
        return { ...item, ...updates }
      }
      if (isObject(newValue)) {
        return { ...item, ...newValue }
      }
      return item
    }

    return array.map((item) =>
      item[propName] === targetValue ? updateFn(item) : item
    )
  }
}

export function updateByIdFull<T extends Record<string, any>>(
  targetValue: any,
  propName: string = '_id',
  newValue: Partial<T> | ((item: T) => Partial<T>),
  array?: T[]
): T[] {
  if (!isArray(array)) {
    return []
  }

  const updateFn = (item: T): T => {
    if (isFunction(newValue)) {
      const updates = newValue(item)
      return { ...item, ...updates }
    }
    if (isObject(newValue)) {
      return { ...item, ...newValue }
    }
    return item
  }

  return array.map((item) =>
    item[propName] === targetValue ? updateFn(item) : item
  )
}