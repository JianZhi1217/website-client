/**
 * 验证工具函数
 */

/**
 * 验证邮箱
 * @param email - 邮箱地址
 * @returns 是否有效
 */
export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * 验证手机号（中国大陆）
 * @param phone - 手机号
 * @returns 是否有效
 */
export function validatePhone(phone: string): boolean {
  const regex = /^1[3-9]\d{9}$/
  return regex.test(phone)
}

/**
 * 验证身份证号（中国大陆）
 * @param idCard - 身份证号
 * @returns 是否有效
 */
export function validateIdCard(idCard: string): boolean {
  const regex = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
  return regex.test(idCard)
}

/**
 * 验证 URL
 * @param url - URL 地址
 * @returns 是否有效
 */
export function validateUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

/**
 * 验证密码强度
 * @param password - 密码
 * @param minLength - 最小长度，默认 8
 * @returns 验证结果对象
 */
export function validatePassword(
  password: string,
  minLength: number = 8,
): {
  valid: boolean
  strength: 'weak' | 'medium' | 'strong'
  message: string
} {
  if (!password || password.length < minLength) {
    return {
      valid: false,
      strength: 'weak',
      message: `密码长度至少为 ${minLength} 位`,
    }
  }

  // 检查是否包含数字
  const hasNumber = /\d/.test(password)
  // 检查是否包含小写字母
  const hasLower = /[a-z]/.test(password)
  // 检查是否包含大写字母
  const hasUpper = /[A-Z]/.test(password)
  // 检查是否包含特殊字符
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password)

  const score = [hasNumber, hasLower, hasUpper, hasSpecial].filter(Boolean).length

  if (score <= 2) {
    return {
      valid: true,
      strength: 'weak',
      message: '密码强度：弱',
    }
  } else if (score === 3) {
    return {
      valid: true,
      strength: 'medium',
      message: '密码强度：中',
    }
  } else {
    return {
      valid: true,
      strength: 'strong',
      message: '密码强度：强',
    }
  }
}

/**
 * 验证是否为空
 * @param value - 值
 * @returns 是否为空
 */
export function isEmpty(value: any): boolean {
  if (value === null || value === undefined) return true
  if (typeof value === 'string' && value.trim() === '') return true
  if (Array.isArray(value) && value.length === 0) return true
  if (typeof value === 'object' && Object.keys(value).length === 0) return true
  return false
}

/**
 * 验证数字范围
 * @param num - 数字
 * @param min - 最小值
 * @param max - 最大值
 * @returns 是否在范围内
 */
export function validateRange(num: number, min?: number, max?: number): boolean {
  if (min !== undefined && num < min) return false
  if (max !== undefined && num > max) return false
  return true
}

/**
 * 验证是否为数字
 * @param value - 值
 * @returns 是否为数字
 */
export function isNumber(value: any): boolean {
  return typeof value === 'number' && !isNaN(value)
}

/**
 * 验证是否为整数
 * @param value - 值
 * @returns 是否为整数
 */
export function isInteger(value: any): boolean {
  return Number.isInteger(value)
}

/**
 * 验证是否为有效的 JSON 字符串
 * @param str - 字符串
 * @returns 是否有效
 */
export function isValidJson(str: string): boolean {
  try {
    JSON.parse(str)
    return true
  } catch {
    return false
  }
}
