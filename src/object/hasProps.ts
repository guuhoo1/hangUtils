import { isArray, isString } from '../shared/is'

export function hasProps(props: string | string[], obj: Record<string, any>): boolean {
  if (isString(props)) {
    return props in obj
  }

  if (!isArray(props)) {
    return false
  }

  if (props.length === 0) {
    return true
  }

  return props.every((prop) => prop in obj)
}