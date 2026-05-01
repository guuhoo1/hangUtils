import { describe, it, expect } from 'vitest'
import { truncate } from '../../src/string/truncate'

describe('truncate', () => {
  it('should truncate string to max length', () => {
    const result = truncate('Hello World', 5)
    expect(result).toBe('Hello...')
  })

  it('should use custom suffix', () => {
    const result = truncate('Hello World', 5, '>>>')
    expect(result).toBe('Hello>>>')
  })

  it('should return original string if shorter than maxLength', () => {
    const result = truncate('Hi', 5)
    expect(result).toBe('Hi')
  })

  it('should handle empty string', () => {
    const result = truncate('', 5)
    expect(result).toBe('')
  })

  it('should handle non-string input', () => {
    const result = truncate(null as any, 5)
    expect(result).toBe('')
  })
})