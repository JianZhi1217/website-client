/**
 * rem 适配工具
 * 根据屏幕宽度动态设置根元素字体大小
 * 完美适配不同分辨率和 Windows 缩放比例
 */
export function initRemAdapter(): void {
  // 设计稿基准宽度（通常为 1920px）
  const designWidth = 1920
  // 基准字体大小（1rem = 16px，这里设置为 16）
  const baseFontSize = 16

  function setRem(): void {
    // 获取当前视口宽度
    const clientWidth = document.documentElement.clientWidth || window.innerWidth

    // 计算缩放比例（考虑最小和最大宽度限制）
    const minWidth = 1200 // 最小宽度
    const maxWidth = 2560 // 最大宽度
    const width = Math.max(minWidth, Math.min(clientWidth, maxWidth))

    // 计算根元素字体大小
    const fontSize = (width / designWidth) * baseFontSize

    // 设置根元素字体大小
    document.documentElement.style.fontSize = `${fontSize}px`

    // 存储到 window 对象，方便调试
    ;(window as any).remBase = fontSize
  }

  // 初始化
  setRem()

  // 监听窗口大小变化
  window.addEventListener('resize', setRem)

  // 监听屏幕方向变化（移动端）
  window.addEventListener('orientationchange', setRem)

  // 监听页面加载完成
  window.addEventListener('load', setRem)
}

/**
 * px 转 rem
 * @param px - 像素值
 * @returns rem 值
 */
export function pxToRem(px: number): string {
  const baseFontSize = (window as any).remBase || 16
  return `${px / baseFontSize}rem`
}
