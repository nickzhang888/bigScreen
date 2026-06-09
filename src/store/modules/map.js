// src/store/modules/map.js
import {
  createMapStyle,
  LAYER_IDS,
  SOURCE_IDS,
  ALL_LAYER_IDS,
  ALL_SOURCE_IDS,
  DEFAULT_MAP_CONFIG,
} from "@/config/map";
import maplibregl from "maplibre-gl";

// 地图默认配置
const MAP_CONFIG = {
  tiandituToken: process.env.VUE_APP_TIANDITU_TOKEN,
  defaultCenter: DEFAULT_MAP_CONFIG.defaultCenter,
  defaultZoom: DEFAULT_MAP_CONFIG.defaultZoom,
};

// 初始化图层可见性状态
const initLayerVisibility = () => {
  const visibility = {};
  ALL_LAYER_IDS.forEach((id) => {
    visibility[id] = true;
  });
  return visibility;
};

const state = {
  instance: null,
  drillDownModal: {
    visible: false,
    title: "",
    content: "",
  },
  layerVisibility: initLayerVisibility(),
};

const mutations = {
  // 地图实例设置
  SET_MAP_INSTANCE(state, instance) {
    state.instance = instance;
  },
  SET_DRILL_DOWN_MODAL(state, payload) {
    state.drillDownModal = { ...state.drillDownModal, ...payload };
  },
  SET_LAYER_VISIBILITY(state, { layerId, visible }) {
    state.layerVisibility[layerId] = visible;
  },
  SET_ALL_LAYERS_VISIBILITY(state, visible) {
    Object.keys(state.layerVisibility).forEach((layerId) => {
      state.layerVisibility[layerId] = visible;
    });
  },
};

const actions = {
  /**
   * 初始化地图实例
   */
  initMap({ commit }, { container, center, zoom }) {
    const mapCenter = center || MAP_CONFIG.defaultCenter;
    const mapZoom = zoom || MAP_CONFIG.defaultZoom;
    const token = MAP_CONFIG.tiandituToken;

    const map = new maplibregl.Map({
      container,
      style: createMapStyle({
        base: [
          `https://t0.tianditu.gov.cn/DataServer?T=img_w&x={x}&y={y}&l={z}&tk=${token}`,
        ],
        label: [
          `https://t0.tianditu.gov.cn/DataServer?T=cva_w&x={x}&y={y}&l={z}&tk=${token}`,
        ],
      }),
      center: mapCenter,
      zoom: mapZoom,
    });

    commit("SET_MAP_INSTANCE", map);
  },

  /**
   * 清除地图上所有自定义图层和数据源
   */
  clearMapLayers({ state }) {
    if (!state.instance) return;
    const map = state.instance;

    ALL_LAYER_IDS.forEach((layerId) => {
      if (map.getLayer(layerId)) map.removeLayer(layerId);
    });
    ALL_SOURCE_IDS.forEach((sourceId) => {
      if (map.getSource(sourceId)) map.removeSource(sourceId);
    });
  },

  /**
   * 更新地图上的数据（点、多边形和线）
   */
  updateMapData({ dispatch, state }, data) {
    if (!state.instance) return;
    const map = state.instance;

    // 先清除旧数据
    dispatch("clearMapLayers");

    // 添加点位数据
    if (data.points && data.points.length > 0) {
      map.addSource(SOURCE_IDS.POINTS, {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: data.points.map((point) => ({
            type: "Feature",
            geometry: { type: "Point", coordinates: point.coordinates },
            properties: { ...point.properties },
          })),
        },
      });

      map.addLayer({
        id: LAYER_IDS.POINTS,
        type: "circle",
        source: SOURCE_IDS.POINTS,
        paint: {
          "circle-radius": 10,
          "circle-color": ["get", "color"],
          "circle-stroke-width": 2,
          "circle-stroke-color": "#fff",
        },
      });

      map.addLayer({
        id: LAYER_IDS.POINTS_LABEL,
        type: "symbol",
        source: SOURCE_IDS.POINTS,
        layout: {
          "text-field": ["get", "title"],
          "text-font": ["Open Sans Semibold", "Arial Unicode MS Bold"],
          "text-offset": [0, 0.6],
          "text-anchor": "top",
          "text-size": 12,
        },
        paint: {
          "text-color": "#ffffff",
          "text-halo-color": "#000000",
          "text-halo-width": 1,
        },
      });
    }

    // 添加多边形数据
    if (data.polygons && data.polygons.length > 0) {
      map.addSource(SOURCE_IDS.POLYGONS, {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: data.polygons.map((polygon) => ({
            type: "Feature",
            geometry: { type: "Polygon", coordinates: polygon.coordinates },
            properties: { ...polygon.properties },
          })),
        },
      });

      map.addLayer({
        id: LAYER_IDS.POLYGONS,
        type: "fill",
        source: SOURCE_IDS.POLYGONS,
        paint: {
          "fill-color": ["get", "color"],
          "fill-opacity": 0.5,
          "fill-outline-color": "#333",
        },
      });

      // 创建多边形中心点数据用于标签显示
      const polygonLabelFeatures = data.polygons
        .filter((polygon) => polygon.properties && polygon.properties.name)
        .map((polygon) => {
          const coords = polygon.coordinates[0];
          let x = 0,
            y = 0,
            n = coords.length - 1;
          for (let i = 0; i < n; i++) {
            x += coords[i][0];
            y += coords[i][1];
          }
          const center = [x / n, y / n];

          return {
            type: "Feature",
            geometry: { type: "Point", coordinates: center },
            properties: { ...polygon.properties },
          };
        });

      if (polygonLabelFeatures.length > 0) {
        map.addSource(SOURCE_IDS.POLYGONS_LABEL, {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: polygonLabelFeatures,
          },
        });

        map.addLayer({
          id: LAYER_IDS.POLYGONS_LABEL,
          type: "symbol",
          source: SOURCE_IDS.POLYGONS_LABEL,
          layout: {
            "text-field": ["get", "name"],
            "text-size": 12,
            "text-allow-overlap": true,
          },
          paint: {
            "text-color": "#ffffff",
            "text-halo-color": "#000000",
            "text-halo-width": 1,
          },
        });
      }
    }

    // 添加线数据
    if (data.lines && data.lines.length > 0) {
      map.addSource(SOURCE_IDS.LINES, {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: data.lines.map((line) => ({
            type: "Feature",
            geometry: { type: "LineString", coordinates: line.coordinates },
            properties: { ...line.properties },
          })),
        },
      });

      map.addLayer({
        id: LAYER_IDS.LINES,
        type: "line",
        source: SOURCE_IDS.LINES,
        layout: {
          "line-cap": "round",
          "line-join": "round",
        },
        paint: {
          "line-color": ["get", "color"],
          "line-width": 4,
          "line-opacity": 0.8,
        },
      });

      map.addLayer({
        id: LAYER_IDS.LINES_LABEL,
        type: "symbol",
        source: SOURCE_IDS.LINES,
        filter: ["has", "name"],
        layout: {
          "text-field": ["coalesce", ["get", "name"], ""],
          "text-size": 12,
          "symbol-placement": "line-center",
          "text-keep-upright": true,
          "text-max-width": 8,
          "text-allow-overlap": true,
          "text-ignore-placement": true,
        },
        paint: {
          "text-color": "#ffffff",
          "text-halo-color": "#000000",
          "text-halo-width": 1,
        },
      });
    }
  },

  openDrillDownModal({ commit }, { title, content }) {
    commit("SET_DRILL_DOWN_MODAL", { visible: true, title, content });
  },

  closeDrillDownModal({ commit }) {
    commit("SET_DRILL_DOWN_MODAL", { visible: false });
  },

  /**
   * 设置单个图层的可见性
   */
  setLayerVisibility({ commit, state }, { layerId, visible }) {
    commit("SET_LAYER_VISIBILITY", { layerId, visible });

    if (state.instance && state.instance.getLayer(layerId)) {
      state.instance.setLayoutProperty(
        layerId,
        "visibility",
        visible ? "visible" : "none",
      );
    }
  },

  /**
   * 设置多个图层的可见性
   */
  setMultipleLayersVisibility({ commit, state }, { layerIds, visible }) {
    layerIds.forEach((layerId) => {
      commit("SET_LAYER_VISIBILITY", { layerId, visible });
      if (state.instance && state.instance.getLayer(layerId)) {
        state.instance.setLayoutProperty(
          layerId,
          "visibility",
          visible ? "visible" : "none",
        );
      }
    });
  },

  /**
   * 设置所有图层的可见性
   */
  setAllLayersVisibility({ commit, state }, visible) {
    commit("SET_ALL_LAYERS_VISIBILITY", visible);

    Object.keys(state.layerVisibility).forEach((layerId) => {
      if (state.instance && state.instance.getLayer(layerId)) {
        state.instance.setLayoutProperty(
          layerId,
          "visibility",
          visible ? "visible" : "none",
        );
      }
    });
  },

  /**
   * 切换单个图层的可见性
   */
  toggleLayerVisibility({ dispatch, state }, layerId) {
    const currentVisibility = state.layerVisibility[layerId];
    dispatch("setLayerVisibility", { layerId, visible: !currentVisibility });
  },

  /**
   * 获取图层可见性状态
   */
  getLayerVisibility({ state }, layerId) {
    return state.layerVisibility[layerId];
  },
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
