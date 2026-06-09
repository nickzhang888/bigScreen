/*
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-30 16:53:48
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-11-20 13:34:52
 */
export function createMapStyle(options) {
  const config = {
    version: 8,
    name: 'Basic',
    glyphs: "https://sdkinteligenceberth.zhonganhse.com:21333/app/font/{fontstack}/{range}.pbf",
    sources: {},
    layers: [
      {
        id: 'base-end',
        type: 'background',
        paint: {
          'background-color': 'transparent',
        },
      },
      {
        id: 'wms-end',
        type: 'background',
        paint: {
          'background-color': 'transparent',
        },
      },
      {
        id: 'custom-tile-end',
        type: 'background',
        paint: {
          'background-color': 'transparent',
        },
      },
    ],
  }

  if (!options) {
    config.layers.unshift({
      id: "background",
      type: "background",
      paint: {
        "background-color": "rgba(212,234,238,1)",
      },
    })
    return config
  }

  const { base, label } = options;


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