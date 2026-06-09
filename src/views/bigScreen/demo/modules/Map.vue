<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-30 16:09:56
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2026-04-23 11:08:00
-->
<template>
  <div class="map-container">
    <div ref="mapContainer" class="map" style="width: 100%; height: 100vh;"></div>
  </div>
</template>

<script>
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { createMapStyle } from './config'
export default {
  name: 'Map',
  data() {
    return {
      map: null,
      center: [122.14287728680256, 29.95439033392877],
      baseToken: '5984b171fc6959856f1582237230eb63',
    }
  },
  computed: {
    tiles() {
      return {
        land: {
          base: [`https://t0.tianditu.gov.cn/DataServer?T=vec_w&x={x}&y={y}&l={z}&tk=${this.baseToken}`],
          label: [`https://t0.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=${this.baseToken}`]
        },
        satellite: {
          base: [`https://t0.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=${this.baseToken}`],
          label: [`https://t0.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=${this.baseToken}`]
        }
      }
    },
  },
  mounted() {
    this.initMap();
  },
  methods: {
    initMap() {
      this.map = new maplibregl.Map({
        container: this.$refs.mapContainer,
        style: createMapStyle(this.tiles['satellite']),
        center: this.center,
        zoom: 16,
        minZoom: 12,
      })
    },
    // 给地图添加图层
    addLayer(layer) {
      this.map.addLayer(layer)
    },
    // 移除图层
    removeLayer(layerId) {
      this.map.removeLayer(layerId)
    },
    // 设置地图中心点
    setCenter(center) {
      this.map.setCenter(center)
    },
    // 设置地图缩放等级
    setZoom(zoom) {
      this.map.setZoom(zoom)
    }
  }
}
</script>

<style lang="scss" scoped>
.map-container {
  width: 100%;
  height: 100%;

  // todo 隐藏地图右下角的缩放控件
  ::v-deep .maplibregl-compact-show {
    display: none !important;
  }
}
</style>