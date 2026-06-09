/**
 * 全局配置
 * @module config
 * @description 应用级别的配置文件，整合所有配置项
 */

/**
 * 应用基础配置
 */
export const APP_CONFIG = {
  // 应用信息
  name: '大屏基础框架',
  version: '1.0.0',

  // 基准尺寸
  baseWidth: 1920,
  baseHeight: 1080,

  // API 配置
  api: {
    baseURL: '/',
    timeout: 10000
  },

  // 刷新配置
  refresh: {
    enabled: true,
    interval: 30000 // 30秒
  },
}

/**
 * 地图配置
 */
export const MAP_CONFIG = {
  // 天地图配置
  tianditu: {
    token: process.env.VUE_APP_TIANDITU_TOKEN || '',
    baseUrl: 'https://t0.tianditu.gov.cn/DataServer',
    layers: {
      img: 'img_w',   // 影像底图
      cva: 'cva_w'    // 影像注记
    }
  },

  // 默认地图参数
  defaultCenter: [122.14287728680256, 29.95439033392877],
  defaultZoom: 15,
  minZoom: 3,
  maxZoom: 18,

  // 字体服务
  glyphsUrl: 'https://sdkinteligenceberth.zhonganhse.com:21333/app/font/{fontstack}/{range}.pbf'
}

/**
 * 主题配置
 */
export const THEME_CONFIG = {
  // 主色调
  colors: {
    primary: '#1890ff',
    success: '#52c41a',
    warning: '#faad14',
    danger: '#f5222d',
    info: '#909399'
  },

  // 大屏专用色
  screen: {
    cyan: '#00ffff',
    neonBlue: '#00c3ff',
    neonGreen: '#23d0b3',
    neonOrange: '#dca550',
    neonRed: '#ff4d4f'
  },

  // 背景色
  backgrounds: {
    main: '#0b1c27',
    darker: '#02052e',
    card: 'rgba(11, 28, 39, 0.9)',
    cardGradient: 'linear-gradient(180deg, rgba(5, 24, 58, 0.9) 0%, rgba(4, 11, 52, 0.9) 100%)',
    dialog: 'rgba(10, 15, 30, 0.95)'
  },

  // 边框色
  borders: {
    primary: 'rgba(29, 168, 236, 0.5)',
    highlight: '#05effc'
  },

  // 文字色
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.65)',
    tertiary: 'rgba(255, 255, 255, 0.45)',
    disabled: 'rgba(255, 255, 255, 0.25)'
  }
}

/**
 * 图表默认配置
 */
export const CHART_CONFIG = {
  // 通用颜色
  colors: ['#1890ff', '#52c41a', '#faad14', '#f5222d', '#722ed1', '#13c2c2'],

  // 背景色
  backgroundColor: 'transparent',

  // 文字样式
  textStyle: {
    color: '#fff',
    fontFamily: 'Microsoft YaHei'
  },

  // 网格配置
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  }
}

/**
 * 统一导出
 */
export default {
  APP_CONFIG,
  MAP_CONFIG,
  THEME_CONFIG,
  CHART_CONFIG
}
