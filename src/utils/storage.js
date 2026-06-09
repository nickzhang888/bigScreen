/**
 * 本地存储工具函数
 * @module utils/storage
 */

/**
 * localStorage 封装
 */
export const local = {
  /**
   * 获取存储项
   * @param {string} key - 键名
   * @param {*} [defaultValue=null] - 默认值
   * @returns {*} 存储的值
   */
  get(key, defaultValue = null) {
    try {
      const value = localStorage.getItem(key)
      if (value === null) return defaultValue
      return JSON.parse(value)
    } catch (e) {
      console.warn(`[storage] Failed to parse localStorage item "${key}":`, e)
      return defaultValue
    }
  },

  /**
   * 设置存储项
   * @param {string} key - 键名
   * @param {*} value - 值
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.warn(`[storage] Failed to set localStorage item "${key}":`, e)
    }
  },

  /**
   * 移除存储项
   * @param {string} key - 键名
   */
  remove(key) {
    localStorage.removeItem(key)
  },

  /**
   * 清空所有存储
   */
  clear() {
    localStorage.clear()
  },

  /**
   * 检查存储项是否存在
   * @param {string} key - 键名
   * @returns {boolean}
   */
  has(key) {
    return localStorage.getItem(key) !== null
  }
}

/**
 * sessionStorage 封装
 */
export const session = {
  get(key, defaultValue = null) {
    try {
      const value = sessionStorage.getItem(key)
      if (value === null) return defaultValue
      return JSON.parse(value)
    } catch (e) {
      console.warn(`[storage] Failed to parse sessionStorage item "${key}":`, e)
      return defaultValue
    }
  },

  set(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value))
    } catch (e) {
      console.warn(`[storage] Failed to set sessionStorage item "${key}":`, e)
    }
  },

  remove(key) {
    sessionStorage.removeItem(key)
  },

  clear() {
    sessionStorage.clear()
  },

  has(key) {
    return sessionStorage.getItem(key) !== null
  }
}

/**
 * 带过期时间的存储
 */
export const storageWithExpiry = {
  /**
   * 获取存储项（检查过期时间）
   * @param {string} key - 键名
   * @param {*} [defaultValue=null] - 默认值
   * @returns {*} 存储的值
   */
  get(key, defaultValue = null) {
    const item = local.get(key)
    if (!item) return defaultValue

    // 检查是否过期
    if (item.expiry && Date.now() > item.expiry) {
      local.remove(key)
      return defaultValue
    }

    return item.value
  },

  /**
   * 设置存储项（带过期时间）
   * @param {string} key - 键名
   * @param {*} value - 值
   * @param {number} [ttl] - 过期时间（毫秒）
   */
  set(key, value, ttl) {
    const item = {
      value,
      expiry: ttl ? Date.now() + ttl : null
    }
    local.set(key, item)
  }
}

// 默认导出 localStorage
export default local
