/**
 * 工具函数统一导出
 * @module utils
 */

// 尺寸计算
export { getCw, getCh, getFontSize } from './size'

// 格式化工具
export * from './format'

// 存储工具
export * from './storage'

// 事件总线
export { EventBus } from './eventBus'

// HTTP 请求
export { default as request } from './axios'
export { serialize, BASE_URL } from './axios'

// 取消重复请求
export { addPendingRequest, removePendingRequest } from './cancelRepeatRequest'
