<!--
 * @Description: 地图信息弹窗组件，在地图点位上方展示小弹窗
 * @Author: xianghaifeng
-->
<template>
  <div class="map-popup-content" v-if="visible">
    <div class="map-popup-header">
      <span class="map-popup-title">{{ title }}</span>
      <button class="map-popup-close" @click="close" aria-label="关闭">
        <span class="close-line"></span>
        <span class="close-line"></span>
      </button>
    </div>
    <div class="map-popup-body">
      <slot>
        <div class="map-popup-fields">
          <div class="map-popup-field" v-for="field in fields" :key="field.label">
            <span class="field-label">{{ field.label }}</span>
            <span class="field-value">{{ field.value }}</span>
          </div>
        </div>
      </slot>
    </div>
    <div class="map-popup-arrow"></div>
  </div>
</template>

<script>
import maplibregl from 'maplibre-gl'

/**
 * 地图信息弹窗组件
 * @description 在地图上点击点位时，在点位上方显示小型信息弹窗。
 * 基于 Maplibre GL Popup 实现，不遮挡全屏。
 *
 * @example
 * <MapPopup
 *   ref="mapPopup"
 *   :map-instance="mapInstance"
 *   title="监测点1"
 *   :fields="[
 *     { label: '类型', value: '温度传感器' },
 *     { label: '状态', value: '正常' }
 *   ]"
 * />
 *
 * // 打开弹窗
 * this.$refs.mapPopup.open([122.14, 29.95])
 *
 * // 关闭弹窗
 * this.$refs.mapPopup.close()
 */
export default {
  name: 'MapPopup',

  props: {
    /**
     * 地图实例（Maplibre GL Map）
     */
    mapInstance: {
      type: Object,
      required: true
    },

    /**
     * 弹窗标题
     */
    title: {
      type: String,
      default: ''
    },

    /**
     * 字段列表，每项包含 label 和 value
     */
    fields: {
      type: Array,
      default: () => []
    },

    /**
     * 弹窗最大宽度
     */
    maxWidth: {
      type: String,
      default: '280px'
    },

    /**
     * 弹窗锚点偏移（像素）
     */
    offset: {
      type: Number,
      default: 15
    }
  },

  data() {
    return {
      popup: null,
      visible: false
    }
  },

  methods: {
    /**
     * 在指定经纬度打开弹窗
     * @param {Array<number>} lngLat - [经度, 纬度]
     */
    open(lngLat) {
      if (!this.mapInstance) return

      this.close()

      this.visible = true

      this.$nextTick(() => {
        const el = this.$el
        if (!el) return

        this.popup = new maplibregl.Popup({
          closeButton: false,
          closeOnClick: false,
          maxWidth: this.maxWidth,
          offset: this.offset,
          anchor: 'bottom'
        })
          .setDOMContent(el)
          .setLngLat(lngLat)
          .addTo(this.mapInstance)
      })
    },

    /**
     * 关闭弹窗
     */
    close() {
      if (this.popup) {
        this.popup.remove()
        this.popup = null
      }
      this.visible = false
    }
  },

  beforeDestroy() {
    this.close()
  }
}
</script>

<style lang="scss" scoped>
.map-popup-content {
  font-family: inherit;
}

.map-popup-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 8px;
  margin-bottom: 8px;
  border-bottom: 1px solid rgba(0, 195, 255, 0.3);
}

.map-popup-title {
  font-size: 14px;
  font-weight: 600;
  color: #00c3ff;
  text-shadow: 0 0 6px rgba(0, 195, 255, 0.4);
}

.map-popup-close {
  position: relative;
  width: 20px;
  height: 20px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &:hover .close-line {
    background: #ff4d4f;
  }
}

.close-line {
  position: absolute;
  width: 12px;
  height: 2px;
  background: rgba(0, 195, 255, 0.6);
  transition: background 0.2s;

  &:first-child {
    transform: rotate(45deg);
  }

  &:last-child {
    transform: rotate(-45deg);
  }
}

.map-popup-body {
  color: #cfe8ff;
  font-size: 12px;
  line-height: 1.6;
}

.map-popup-fields {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.map-popup-field {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;

  .field-label {
    color: rgba(255, 255, 255, 0.6);
    flex-shrink: 0;
  }

  .field-value {
    color: #e6f7ff;
    font-weight: 500;
    text-align: right;
  }
}

.map-popup-arrow {
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-top: 6px solid rgba(10, 15, 35, 0.95);
  margin: 0 auto;
}
</style>

<style lang="scss">
// Maplibre Popup 容器样式（需要全局样式覆盖）
.maplibregl-popup {
  &.maplibregl-popup-anchor-bottom {
    .maplibregl-popup-tip {
      border-top-color: rgba(10, 15, 35, 0.95);
    }
  }

  .maplibregl-popup-content {
    background: rgba(10, 15, 35, 0.95);
    border: 1px solid rgba(0, 195, 255, 0.3);
    border-radius: 4px;
    padding: 12px 14px;
    box-shadow: 0 0 15px rgba(0, 195, 255, 0.15),
      inset 0 0 10px rgba(0, 195, 255, 0.05);
    min-width: 180px;
  }

  .maplibregl-popup-tip {
    border-top-color: rgba(10, 15, 35, 0.95);
  }

  .maplibregl-popup-close-button {
    display: none;
  }
}
</style>
