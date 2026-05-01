import { BLINK_DURATION, BLINK_CLASS_NAME } from '../shared/constant'

/**
 * 让 DOM 元素闪烁（边框红色闪烁效果）
 * @param element - DOM 元素
 * @param duration - 闪烁持续时间（毫秒），默认为 3000
 * @example
 * ```typescript
 * const element = document.getElementById('myElement')
 * blinkDomElement(element)
 * ```
 */
export function blinkDomElement(
  element: HTMLElement,
  duration: number = BLINK_DURATION
): void {
  if (!element || !(element instanceof HTMLElement)) {
    return
  }

  element.classList.add(BLINK_CLASS_NAME)
  const originalBorder = element.style.border

  let blinkCount = 0
  const maxBlinks = 6
  const interval = duration / maxBlinks

  const blinkInterval = setInterval(() => {
    if (blinkCount >= maxBlinks) {
      clearInterval(blinkInterval)
      element.classList.remove(BLINK_CLASS_NAME)
      element.style.border = originalBorder
      return
    }
    element.style.border = blinkCount % 2 === 0 ? '2px solid red' : originalBorder
    blinkCount++
  }, interval)
}