<!--
 * @Descripttion: 地图容器
 * @Author: xianghaifeng
 * @Date: 2025-10-14 09:31:54
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2026-01-19 16:34:58
-->
<template>
  <div ref="mapContainer" class="map-container"></div>
</template>

<script>
import { mapState, mapActions } from "vuex";
import { EventBus } from "@/utils/eventBus";

export default {
  data() {
    return {
      unsubscribe: null,
      layers: [
        //点位图层
        "custom-points-layer",
        //线图层
        "custom-lines-layer",
        //多边形图层
        "custom-polygons-layer",
      ],
    };
  },
  computed: {
    ...mapState({
      mapInstance: (state) => state.map.instance,
    }),
  },
  methods: {
    ...mapActions({
      initMap: "map/initMap",
    }),
    handleMapLoad() {
      console.info("地图加载完成");
      // 地图加载完成后发出事件通知
      EventBus.$emit("mapLoaded", this.mapInstance);

      // 为每个图层添加事件监听
      this.layers.forEach((layer) => {
        this.mapInstance.on("click", layer, this.handleLayerClick);
        this.mapInstance.on("mouseenter", layer, this.handleMouseEnter);
        this.mapInstance.on("mouseleave", layer, this.handleMouseLeave);
      });
    },
    getLayerType(layer) {
      if (layer.includes("points")) return "point";
      if (layer.includes("lines")) return "line";
      if (layer.includes("polygons")) return "polygon";
      return "unknown";
    },

    handleLayerClick(e) {
      const properties = e.features[0].properties;
      const type = this.getLayerType(e.features[0].layer?.id);
      EventBus.$emit("mapElementClicked", { type, properties });
    },

    handleMouseEnter() {
      this.mapInstance.getCanvas().style.cursor = "pointer";
    },

    handleMouseLeave() {
      this.mapInstance.getCanvas().style.cursor = "";
    },
    setSubscribe() {
      this.unsubscribe = this.$store.subscribe((mutation) => {
        console.info("mutation 被触发", mutation.type);
        if (mutation.type === "map/SET_MAP_INSTANCE") {
          this.handleMapReady();
        }
      });
    },
    handleMapReady() {
      if (this.mapInstance) {
        // 地图准备好后的逻辑
        this.mapInstance.on("load", this.handleMapLoad);
      }
    },
    handleMapElementClicked(data) {
      const { type, properties } = data;
      let title = "";
      let content = "";

      switch (type) {
        case "point":
          title = `点位详情: ${
            properties.title || properties.name || "未知点位"
          }`;
          content = `<p>您点击了点位 <strong>${
            properties.title || properties.name || "未知点位"
          }</strong>。</p>`;
          break;
        case "line":
          title = `线路详情: ${properties.name || "未知线路"}`;
          content = `<p>您点击了线路 <strong>${
            properties.name || "未知线路"
          }</strong>。</p>`;
          break;
        case "polygon":
          title = `区域详情: ${properties.name || "未知区域"}`;
          content = `<p>您点击了区域 <strong>${
            properties.name || "未知区域"
          }</strong>。</p>`;
          break;
        default:
          title = "元素详情";
          content = "<p>您点击了一个地图元素。</p>";
      }
      console.log(data, title, content);

      this.$store.dispatch("map/openDrillDownModal", {
        title: title,
        content: content,
      });
    },
  },
  mounted() {
    this.setSubscribe();

    // 初始化地图 - 使用对象参数
    this.initMap({
      container: this.$refs.mapContainer,
    });
  },
  beforeDestroy() {
    EventBus.$off("mapElementClicked");
    if (this.mapInstance) {
      // 清理点图层事件
      this.mapInstance.off("click", "custom-points-layer");
      this.mapInstance.off("mouseenter", "custom-points-layer");
      this.mapInstance.off("mouseleave", "custom-points-layer");

      // 清理线图层事件
      this.mapInstance.off("click", "custom-lines-layer");
      this.mapInstance.off("mouseenter", "custom-lines-layer");
      this.mapInstance.off("mouseleave", "custom-lines-layer");

      // 清理多边形图层事件
      this.mapInstance.off("click", "custom-polygons-layer");
      this.mapInstance.off("mouseenter", "custom-polygons-layer");
      this.mapInstance.off("mouseleave", "custom-polygons-layer");

      this.mapInstance.remove(); // 移除地图实例，释放资源
    }
  },
};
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