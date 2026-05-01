import { describe, it, expect } from 'vitest'
import { unique } from '../../src/array/unique'

describe('unique', () => {
  it('should remove duplicate values', () => {
    const list = [1, 2, 2, 3, 3, 3]
    const result = unique(list)
    expect(result).toEqual([1, 2, 3])
  })

  it('should handle strings', () => {
    const list = ['a', 'b', 'a', 'c']
    const result = unique(list)
    expect(result).toEqual(['a', 'b', 'c'])
  })

  it('should handle empty array', () => {
    const result = unique([])
    expect(result).toEqual([])
  })

  it('should handle non-array input', () => {
    const result = unique(null as any)
    expect(result).toEqual([])
  })
})