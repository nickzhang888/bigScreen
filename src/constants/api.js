/**
 * API 相关常量
 * @module constants/api
 */

/**
 * HTTP 状态码
 */
export const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500
}

/**
 * 业务状态码
 */
export const BIZ_CODE = {
  SUCCESS: 200,
  SUCCESS_ALT: '200',
  SUCCESS_BIZ: 1000000,
  SUCCESS_BIZ_ALT: '1000000'
}

/**
 * 成功状态码列表
 */
export const SUCCESS_CODES = [
  BIZ_CODE.SUCCESS,
  BIZ_CODE.SUCCESS_ALT,
  BIZ_CODE.SUCCESS_BIZ,
  BIZ_CODE.SUCCESS_BIZ_ALT
]

/**
 * 请求超时时间（毫秒）
 */
export const REQUEST_TIMEOUT = 10000

/**
 * API 前缀
 */
export const API_PREFIX = {
  DEFAULT: '/',
  SAPI: '/sapi',
  NAPI: '/napi',
  API: '/api',
  API2: '/api2'
}

/**
 * 请求方法
 */
export const REQUEST_METHOD = {
  GET: 'get',
  POST: 'post',
  PUT: 'put',
  DELETE: 'delete',
  PATCH: 'patch'
}

/**
 * Content-Type
 */
export const CONTENT_TYPE = {
  JSON: 'application/json',
  FORM: 'application/x-www-form-urlencoded',
  MULTIPART: 'multipart/form-data'
}
