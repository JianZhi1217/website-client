import { ref, computed, onMounted, onUnmounted } from 'vue'

/**
 * 响应式适配 Composable
 * 用于检测屏幕尺寸、设备类型和缩放比例
 */
export function useResponsive() {
  const screenWidth = ref<number>(window.innerWidth)
  const screenHeight = ref<number>(window.innerHeight)
  const devicePixelRatio = ref<number>(window.devicePixelRatio)
  const scale = ref<number>(1)

  // 计算实际缩放比例
  const calculateScale = (): void => {
    const logicalWidth = screen.width
    const actualWidth = window.innerWidth
    scale.value = logicalWidth / actualWidth
  }

  // 更新屏幕信息
  const updateScreenInfo = (): void => {
    screenWidth.value = window.innerWidth
    screenHeight.value = window.innerHeight
    devicePixelRatio.value = window.devicePixelRatio
    calculateScale()
  }

  // 判断设备类型
  const isMobile = computed(() => screenWidth.value < 768)
  const isTablet = computed(() => screenWidth.value >= 768 && screenWidth.value < 1024)
  const isDesktop = computed(() => screenWidth.value >= 1024)
  const isLargeDesktop = computed(() => screenWidth.value >= 1920)

  // 判断缩放比例
  const isScaled = computed(() => scale.value !== 1)
  const scalePercent = computed(() => Math.round(scale.value * 100))

  // 响应式断点
  const breakpoint = computed(() => {
    if (screenWidth.value < 640) return 'xs'
    if (screenWidth.value < 768) return 'sm'
    if (screenWidth.value < 1024) return 'md'
    if (screenWidth.value < 1280) return 'lg'
    if (screenWidth.value < 1536) return 'xl'
    if (screenWidth.value < 1920) return '2xl'
    if (screenWidth.value < 2560) return '3xl'
    return '4xl'
  })

  onMounted(() => {
    updateScreenInfo()
    window.addEventListener('resize', updateScreenInfo)
    window.addEventListener('orientationchange', updateScreenInfo)
  })

  onUnmounted(() => {
    window.removeEventListener('resize', updateScreenInfo)
    window.removeEventListener('orientationchange', updateScreenInfo)
  })

  return {
    // 状态
    screenWidth,
    screenHeight,
    devicePixelRatio,
    scale,
    // 计算属性
    isMobile,
    isTablet,
    isDesktop,
    isLargeDesktop,
    isScaled,
    scalePercent,
    breakpoint,
    // 方法
    updateScreenInfo,
  }
}
