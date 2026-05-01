import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { throttle } from '../../src/function/throttle'

describe('throttle', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should call function immediately on first call', () => {
    const fn = vi.fn()
    const throttledFn = throttle(fn, 300)

    throttledFn()
    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('should not call again within the wait period', () => {
    const fn = vi.fn()
    const throttledFn = throttle(fn, 300)

    throttledFn()
    vi.advanceTimersByTime(100)
    throttledFn()
    vi.advanceTimersByTime(100)
    throttledFn()

    expect(fn).toHaveBeenCalledTimes(1)
  })

  it('should call again after the wait period', () => {
    const fn = vi.fn()
    const throttledFn = throttle(fn, 300)

    throttledFn()
    expect(fn).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(300)
    throttledFn()
    expect(fn).toHaveBeenCalledTimes(2)
  })

  it('should pass arguments to the throttled function', () => {
    const fn = vi.fn()
    const throttledFn = throttle(fn, 300)

    throttledFn('arg1', 'arg2')
    expect(fn).toHaveBeenCalledWith('arg1', 'arg2')
  })
})