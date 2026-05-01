import { isNumber } from '../shared/is'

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