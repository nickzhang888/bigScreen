/**
 * 地图配置
 * @description 地图样式生成函数
 * @module config/map
 */

import { TIANDITU_SERVICE } from '@/constants/map'

/**
 * 字体服务地址
 */
const GLYPHS_URL = 'https://sdkinteligenceberth.zhonganhse.com:21333/app/font/{fontstack}/{range}.pbf'

/**
 * 天地图瓦片服务基础 URL
 */
const TIANDITU_BASE_URL = 'https://t0.tianditu.gov.cn/DataServer'

/**
 * 创建天地图瓦片 URL
 * @param {string} serviceType - 服务类型 (img_w, cva_w, vec_w, cia_w)
 * @param {string} token - 天地图 Token
 * @returns {string} 瓦片 URL
 */
export function createTiandituTileUrl(serviceType, token) {
  return `${TIANDITU_BASE_URL}?T=${serviceType}&x={x}&y={y}&l={z}&tk=${token}`
}

/**
 * 创建 MapLibre GL 地图样式配置
 * @param {Object} options - 配置选项
 * @param {string[]} [options.base] - 底图瓦片服务地址数组
 * @param {string[]} [options.label] - 标注瓦片服务地址数组
 * @returns {Object} MapLibre GL 样式配置对象
 */
export function createMapStyle(options) {
  const config = {
    version: 8,
    name: 'Basic',
    glyphs: GLYPHS_URL,
    sources: {},
    layers: [
      {
        id: 'base-end',
        type: 'background',
        paint: { 'background-color': 'transparent' },
      },
      {
        id: 'wms-end',
        type: 'background',
        paint: { 'background-color': 'transparent' },
      },
      {
        id: 'custom-tile-end',
        type: 'background',
        paint: { 'background-color': 'transparent' },
      },
    ],
  }

  if (!options) {
    config.layers.unshift({
      id: 'background',
      type: 'background',
      paint: { 'background-color': 'rgba(212,234,238,1)' },
    })
    return config
  }

  const { base, label } = options

  if (label) {
    config.sources.label = {
      tiles: label,
      type: 'raster',
      tileSize: 256,
      minzoom: 0,
      maxzoom: 17,
    }
    config.layers.unshift({
      id: 'base_layer',
      source: 'label',
      type: 'raster',
    })
  }

  if (base) {
    config.sources.base = {
      tiles: base,
      type: 'raster',
      tileSize: 256,
      minzoom: 0,
      maxzoom: 17,
    }
    config.layers.unshift({
      id: 'base_label_layer',
      source: 'base',
      type: 'raster',
    })
  }

  return config
}

/**
 * 创建天地图样式配置
 * @param {string} token - 天地图 Token
 * @param {string} [baseType='img_w'] - 底图类型
 * @param {string} [labelType='cva_w'] - 注记类型
 * @returns {Object} MapLibre GL 样式配置对象
 */
export function createTiandituStyle(token, baseType = TIANDITU_SERVICE.IMG_W, labelType = TIANDITU_SERVICE.CVA_W) {
  return createMapStyle({
    base: [createTiandituTileUrl(baseType, token)],
    label: [createTiandituTileUrl(labelType, token)]
  })
}

// 从 constants 重新导出常量，保持向后兼容
export {
  LAYER_IDS,
  SOURCE_IDS,
  ALL_LAYER_IDS,
  ALL_SOURCE_IDS,
  DEFAULT_MAP_CONFIG,
  MAP_EVENTS,
  MAP_ELEMENT_TYPES
} from '@/constants/map'
