/**
 * 地图相关 API
 * @module api/modules/map
 */

import request from '@/utils/axios'

const API_PREFIX = '/api/map'

/**
 * 获取地图点位数据
 * @param {Object} params - 查询参数
 * @param {string} [params.region] - 区域编码
 * @param {string} [params.type] - 点位类型
 * @returns {Promise<Object>}
 */
export function getMapPoints(params) {
  return request({
    url: `${API_PREFIX}/points`,
    method: 'get',
    params
  })
}

/**
 * 获取地图多边形数据
 * @param {Object} params - 查询参数
 * @returns {Promise<Object>}
 */
export function getMapPolygons(params) {
  return request({
    url: `${API_PREFIX}/polygons`,
    method: 'get',
    params
  })
}

/**
 * 获取地图线数据
 * @param {Object} params - 查询参数
 * @returns {Promise<Object>}
 */
export function getMapLines(params) {
  return request({
    url: `${API_PREFIX}/lines`,
    method: 'get',
    params
  })
}

/**
 * 获取图层数据
 * @param {string} layerId - 图层ID
 * @returns {Promise<Object>}
 */
export function getLayerData(layerId) {
  return request({
    url: `${API_PREFIX}/layers/${layerId}`,
    method: 'get'
  })
}

/**
 * 搜索地址
 * @param {Object} params
 * @param {string} params.keyword - 搜索关键词
 * @param {string} [params.city] - 城市名称
 * @returns {Promise<Object>}
 */
export function searchAddress(params) {
  return request({
    url: `${API_PREFIX}/search`,
    method: 'get',
    params
  })
}
