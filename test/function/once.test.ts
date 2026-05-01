import { describe, it, expect, vi } from 'vitest'
import { once } from '../../src/function/once'

describe('once', () => {
  it('should call function only once', () => {
    const fn = vi.fn()
    const onceFn = once(fn)

    onceFn()
    onceFn()
    onceFn()

    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('should return the same result on subsequent calls', () => {
    const onceFn = once(() => 42)

    const result1 = onceFn()
    const result2 = onceFn()

    expect(result1).toBe(42)
    expect(result2).toBe(42)
  })

  it('should pass arguments on first call only', () => {
    const fn = vi.fn()
    const onceFn = once(fn)

    onceFn('arg1', 'arg2')
    onceFn()

    expect(fn).toHaveBeenCalledWith('arg1', 'arg2')
    expect(fn).toHaveBeenCalledTimes(1)
  })
})