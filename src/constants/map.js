/**
 * 地图相关常量
 * @module constants/map
 */

/**
 * 图层 ID 常量
 */
export const LAYER_IDS = {
  // 数据图层
  POINTS: 'custom-points-layer',
  POLYGONS: 'custom-polygons-layer',
  LINES: 'custom-lines-layer',
  // 标签图层
  POINTS_LABEL: 'custom-points-label-layer',
  POLYGONS_LABEL: 'custom-polygons-label-layer',
  LINES_LABEL: 'custom-lines-label-layer',
}

/**
 * 数据源 ID 常量
 */
export const SOURCE_IDS = {
  POINTS: 'custom-points-source',
  POLYGONS: 'custom-polygons-source',
  LINES: 'custom-lines-source',
  POINTS_LABEL: 'custom-points-label-source',
  POLYGONS_LABEL: 'custom-polygons-label-source'
}

/**
 * 所有图层 ID 列表
 */
export const ALL_LAYER_IDS = Object.values(LAYER_IDS)

/**
 * 所有数据源 ID 列表
 */
export const ALL_SOURCE_IDS = Object.values(SOURCE_IDS)

/**
 * 默认地图配置
 */
export const DEFAULT_MAP_CONFIG = {
  defaultCenter: [122.14287728680256, 29.95439033392877],
  defaultZoom: 15,
  minZoom: 3,
  maxZoom: 18
}

/**
 * 天地图服务类型
 */
export const TIANDITU_SERVICE = {
  IMG_W: 'img_w',     // 影像底图
  CVA_W: 'cva_w',     // 影像注记
  VEC_W: 'vec_w',     // 矢量底图
  CIA_W: 'cia_w'      // 矢量注记
}

/**
 * 地图事件类型
 */
export const MAP_EVENTS = {
  LOAD: 'mapLoaded',
  ELEMENT_CLICKED: 'mapElementClicked',
  ZOOM_END: 'zoomend',
  MOVE_END: 'moveend'
}

/**
 * 地图元素类型
 */
export const MAP_ELEMENT_TYPES = {
  POINT: 'point',
  LINE: 'line',
  POLYGON: 'polygon'
}
