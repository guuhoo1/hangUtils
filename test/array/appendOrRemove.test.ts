import { describe, it, expect } from 'vitest'
import { appendOrRemove } from '../../src/array/appendOrRemove'

describe('appendOrRemove', () => {
  it('should add item to list when not present', () => {
    const list = ['one', 'two', 'three']
    const result = appendOrRemove('four', list)
    expect(result).toEqual(['one', 'two', 'three', 'four'])
  })

  it('should remove item from list when present', () => {
    const list = ['one', 'two', 'three']
    const result = appendOrRemove('two', list)
    expect(result).toEqual(['one', 'three'])
  })

  it('should handle empty list', () => {
    const result = appendOrRemove('one', [])
    expect(result).toEqual(['one'])
  })

  it('should handle non-array input', () => {
    const result = appendOrRemove('one', null as any)
    expect(result).toEqual(['one'])
  })
})