import { describe, it, expect } from 'vitest'
import { camelCase } from '../../src/string/camelCase'

describe('camelCase', () => {
  it('should convert snake_case to camelCase', () => {
    const result = camelCase('hello_world')
    expect(result).toBe('helloWorld')
  })

  it('should convert kebab-case to camelCase', () => {
    const result = camelCase('hello-world')
    expect(result).toBe('helloWorld')
  })

  it('should convert space separated to camelCase', () => {
    const result = camelCase('hello world')
    expect(result).toBe('helloWorld')
  })

  it('should handle non-string input', () => {
    const result = camelCase(null as any)
    expect(result).toBe('')
  })
})