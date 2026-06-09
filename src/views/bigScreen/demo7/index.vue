/**
* 生产监控中心大屏示例
* @description 基于 demo2 布局模板，展示项目工具方法、常量、组件的使用
* @author Claude
* @date 2025-03-24
*/
<template>
  <div class="dashboard">
    <div class="map-container">
      <Map />
    </div>
    <!-- 头部 -->
    <Header :title="pageTitle" backgroundColor="#02052E">
      <template #left>
        <div class="header-left">
          <div class="header-left-top">{{ weatherText }}</div>
          <div class="header-left-bottom">
            <div
              class="card4-item"
              v-for="item in modules"
              :key="item.id"
              @click="handleModuleClick(item.id)"
              :class="{ active: activeModule === item.id }"
            >
              {{ item.name }}
            </div>
          </div>
        </div>
      </template>
      <template #right>
        <div class="header-right">
          <LabelItem
            title="在线设备"
            :content="statistics.onlineDevices"
            unit="台"
            direction="horizontal"
            number-color="linear-gradient(180deg, #00c3ff 0%, #1890ff 100%)"
          />
          <LabelItem
            title="告警数量"
            :content="statistics.alertCount"
            unit="条"
            direction="horizontal"
            number-color="linear-gradient(180deg, #ff4d4f 0%, #f5222d 100%)"
          />
        </div>
      </template>
    </Header>

    <!-- 图层控制面板 -->
    <div class="layer-control-panel">
      <Card title="图层控制">
        <div class="layer-controls">
          <el-checkbox
            v-for="layer in dataLayers"
            :key="layer.id"
            v-model="layer.visible"
            @change="handleLayerChange(layer)"
            class="layer-checkbox"
          >
            {{ layer.name }}
          </el-checkbox>
          <el-checkbox
            v-model="labelsVisible"
            @change="toggleLabelsLayer"
            class="layer-checkbox"
          >
            标签图层
          </el-checkbox>
          <div class="layer-control-buttons">
            <el-button size="small" @click="showAllLayers">显示全部</el-button>
            <el-button size="small" @click="hideAllLayers">隐藏全部</el-button>
          </div>
        </div>
        <el-button
          size="small"
          @click="resetMap"
          class="reset-button"
          style="margin-top: 10px"
          >{{ msg }}</el-button
        >
      </Card>
    </div>

    <!-- 内容区 -->
    <main class="content">
      <div
        class="left-column"
        :class="!isFullscreen ? 'left-slide-in' : 'left-slide-out'"
      >
        <div class="left-top">
          <Card title="设备状态分布" variant="new">
            <PieChart ref="pieChart" :data="deviceStatusData" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="告警趋势" variant="new">
            <LineChart ref="lineChart" :data="alertTrendData" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="实时告警" variant="new">
            <AutoScrollTable
              :columns="alertColumns"
              :data-source="alertList"
              :speed="50"
              :show-header="true"
            >
              <template #level="{ value }">
                <span :class="['level-tag', `level-${value}`]">
                  {{ getLevelText(value) }}
                </span>
              </template>
            </AutoScrollTable>
          </Card>
        </div>
      </div>

      <div
        class="center-column"
        :class="!isFullscreen ? 'center-slide-in' : 'center-slide-out'"
      >
        <Card title="生产数据统计" variant="new">
          <div class="production-stats">
            <LabelItem
              v-for="stat in productionStats"
              :key="stat.label"
              :title="stat.label"
              :content="stat.value"
              :unit="stat.unit"
              direction="vertical"
              number-size="1vw"
              :number-color="stat.color"
            />
          </div>
        </Card>
        <Card title="整改状态矩阵" variant="new">
          <LineChart ref="lineChart" :data="alertTrendData" />
        </Card>
      </div>

      <div
        class="right-column"
        :class="!isFullscreen ? 'right-slide-in' : 'right-slide-out'"
      >
        <div class="left-top">
          <Card title="设备列表" variant="new">
            <AutoScrollTable
              :columns="deviceColumns"
              :data-source="deviceList"
              :speed="40"
              :show-header="true"
            >
              <template #status="{ value }">
                <span :class="['status-tag', `status-${value}`]">
                  {{ getStatusText(value) }}
                </span>
              </template>
            </AutoScrollTable>
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="泊位作业信息" variant="new">
            <BerthCardList :list="berthData" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="整改统计" variant="new">
            <StatusMatrix :columns="companyList" :table-data="statusData" />
          </Card>
        </div>
      </div>
    </main>

    <!-- 弹窗 -->
    <SciFiDialog
      :visible.sync="dialogVisible"
      :title="dialogTitle"
      :content="dialogContent"
      width="500px"
      :closable="true"
      :close-on-click-overlay="true"
    >
      <div v-html="dialogContent" slot="default"></div>
      <div slot="footer" class="footer-buttons">
        <!-- <el-button size="small" @click="closeDialog">关闭</el-button> -->
      </div>
    </SciFiDialog>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex";
import { APP_CONFIG } from "@/config";
import { LAYER_IDS, MAP_EVENTS, MAP_ELEMENT_TYPES } from "@/constants/map";
import { formatNumber, formatPercent } from "@/utils/format";
import storage from "@/utils/storage";
import { EventBus } from "@/utils/eventBus";

import Header from "../components/Header.vue";
import Card from "../components/Card.vue";
import LabelItem from "../components/LabelItem.vue";
import AutoScrollTable from "../components/AutoScrollTable.vue";
import StatusMatrix from "../components/StatusMatrix.vue";
import Map from "../components/MapContainer.vue";
import SciFiDialog from "../components/SciFiDialog.vue";
import BerthCardList from "../components/BerthCardList.vue";
import PieChart from "./modules/PieChart.vue";
import LineChart from "./modules/LineChart.vue";

// 存储键常量
const STORAGE_KEYS = {
  LAYER_VISIBILITY: "demo7_layer_visibility",
};

export default {
  name: "Demo7",

  components: {
    Header,
    Card,
    LabelItem,
    AutoScrollTable,
    StatusMatrix,
    Map,
    SciFiDialog,
    BerthCardList,
    PieChart,
    LineChart,
  },

  data() {
    return {
      msg: "全屏",
      isFullscreen: false,
      pageTitle: APP_CONFIG.name || "生产监控中心",

      // 天气信息
      weatherText: "26℃ 多云 (2.8m/s) 东风(NNE)",

      // 模块切换
      modules: [
        { id: 1, name: "模块1" },
        { id: 2, name: "模块2" },
        { id: 3, name: "模块3" },
        { id: 4, name: "模块4" },
      ],
      activeModule: 1,

      // 统计数据
      statistics: {
        onlineDevices: 128,
        alertCount: 5,
      },

      // 图层控制
      dataLayers: [
        { id: LAYER_IDS.POINTS, name: "点图层", visible: true },
        { id: LAYER_IDS.POLYGONS, name: "多边形图层", visible: true },
        { id: LAYER_IDS.LINES, name: "线图层", visible: true },
      ],
      labelsVisible: true,

      // 告警表格配置
      alertColumns: [
        { title: "时间", dataIndex: "time" },
        { title: "设备", dataIndex: "device" },
        { title: "类型", dataIndex: "type" },
        { title: "级别", dataIndex: "level" },
      ],

      // 设备表格配置
      deviceColumns: [
        { title: "设备名称", dataIndex: "name" },
        { title: "位置", dataIndex: "location" },
        { title: "状态", dataIndex: "status" },
        { title: "更新时间", dataIndex: "updateTime" },
      ],

      // 公司列表
      companyList: [
        "公司A",
        "公司B",
        "公司C",
        "公司D",
        "公司E",
        "公司F",
        "公司G",
      ],

      // 整改状态数据
      statusData: [
        {
          label: "整改中",
          color: "#dca550",
          values: [4, 2, 0, 5, 0, 1, 1],
        },
        {
          label: "已整改",
          color: "#22aaff",
          values: [10, 12, 13, 8, 7, 20, 14],
        },
        {
          label: "已验收",
          color: "#23d0b3",
          values: [9, 12, 11, 7, 7, 19, 14],
        },
      ],

      // 泊位数据
      berthData: [
        {
          status: "running",
          statusText: "进行中",
          berthName: "4#泊位",
          shipName: "思杰21",
          quantity: "0.271",
          unit: "万吨",
          cargoName: "出口退税低硫燃料油",
          operationCode: "D-02",
          operationType: "装油作业",
        },
        {
          status: "pending",
          statusText: "未开始",
          berthName: "5#泊位",
          shipName: "远洋1号",
          quantity: "0.520",
          unit: "万吨",
          cargoName: "进口原油",
          operationCode: "D-03",
          operationType: "卸油作业",
        },
        {
          status: "pending",
          statusText: "未开始",
          berthName: "6#泊位",
          shipName: "海运8号",
          quantity: "0.380",
          unit: "万吨",
          cargoName: "柴油装船",
          operationCode: "D-04",
          operationType: "装油作业",
        },
      ],

      // 弹窗
      dialogVisible: false,
      dialogTitle: "",
      dialogContent: "",

      // 定时器
      refreshTimer: null,
    };
  },

  computed: {
    ...mapState({
      mapInstance: (state) => state.map.instance,
      drillDownModal: (state) => state.map.drillDownModal,
    }),

    // 设备状态饼图数据
    deviceStatusData() {
      return [
        { name: "正常运行", value: 85, color: "#52c41a" },
        { name: "维护中", value: 10, color: "#faad14" },
        { name: "故障", value: 5, color: "#f5222d" },
      ];
    },

    // 告警趋势数据
    alertTrendData() {
      const hours = [];
      const values = [];
      for (let i = 12; i >= 0; i--) {
        const date = new Date();
        date.setHours(date.getHours() - i);
        hours.push(`${date.getHours()}:00`);
        values.push(Math.floor(Math.random() * 20) + 5);
      }
      return { hours, values };
    },

    // 生产统计数据
    productionStats() {
      return [
        {
          label: "日产量",
          value: formatNumber(12580),
          unit: "吨",
          color: "linear-gradient(180deg, #00c3ff 0%, #1890ff 100%)",
        },
        {
          label: "月产量",
          value: formatNumber(358420),
          unit: "吨",
          color: "linear-gradient(180deg, #23d0b3 0%, #13c2c2 100%)",
        },
        {
          label: "完成率",
          value: "86.5",
          unit: "%",
          color: "linear-gradient(180deg, #dca550 0%, #faad14 100%)",
        },
        {
          label: "合格率",
          value: "99.2",
          unit: "%",
          color: "linear-gradient(180deg, #52c41a 0%, #73d13d 100%)",
        },
      ];
    },

    // 告警列表
    alertList() {
      return Array.from({ length: 20 }, (_, i) => ({
        time: this.formatTime(new Date(Date.now() - i * 60000)),
        device: `设备-${String.fromCharCode(65 + (i % 26))}`,
        type: ["温度异常", "压力过高", "流量不足", "液位报警"][i % 4],
        level: ["info", "warning", "error"][i % 3],
      }));
    },

    // 设备列表
    deviceList() {
      return Array.from({ length: 15 }, (_, i) => ({
        name: `生产设备-${i + 1}`,
        location: `车间-${Math.floor(i / 5) + 1}`,
        status: ["running", "maintenance", "error"][i % 3],
        updateTime: this.formatTime(new Date(Date.now() - i * 120000)),
      }));
    },
  },

  mounted() {
    this.initPage();
    this.setupEventListeners();
    this.startAutoRefresh();
  },

  beforeDestroy() {
    this.cleanup();
  },

  methods: {
    ...mapActions({
      setLayerVisibility: "map/setLayerVisibility",
      setAllLayersVisibility: "map/setAllLayersVisibility",
      updateMapData: "map/updateMapData",
      changeModule: "app/changeModule",
    }),

    /**
     * 关闭下钻弹窗
     */
    closeDrillDownModal() {
      this.$store.commit("map/SET_DRILL_DOWN_MODAL", {
        visible: false,
        title: "",
        content: "",
      });
    },
    /**
     * 全屏切换
     */
    resetMap() {
      this.isFullscreen = !this.isFullscreen;
      this.msg = this.isFullscreen ? "退出全屏" : "全屏";
      // this.mapInstance?.reset();
    },

    /**
     * 初始化页面
     */
    initPage() {
      // 从本地存储恢复图层可见性设置
      const savedVisibility = storage.get(STORAGE_KEYS.LAYER_VISIBILITY);
      if (savedVisibility) {
        this.dataLayers.forEach((layer) => {
          if (savedVisibility[layer.id] !== undefined) {
            layer.visible = savedVisibility[layer.id];
          }
        });
        this.labelsVisible = savedVisibility.labels ?? true;
      }
    },

    /**
     * 设置事件监听
     */
    setupEventListeners() {
      // 监听地图加载完成事件
      EventBus.$on(MAP_EVENTS.LOAD, this.loadMapData);
      // 监听地图元素点击事件
      EventBus.$on(MAP_EVENTS.ELEMENT_CLICKED, this.handleMapElementClick);
    },

    /**
     * 开始自动刷新
     */
    startAutoRefresh() {
      if (APP_CONFIG.refresh?.enabled) {
        this.refreshTimer = setInterval(() => {
          this.refreshData();
        }, APP_CONFIG.refresh.interval);
      }
    },

    /**
     * 加载地图数据
     */
    loadMapData() {
      const mockData = {
        points: Array.from({ length: 20 }, (_, i) => ({
          coordinates: [
            122.142877 + (Math.random() - 0.5) * 0.01,
            29.95439 + (Math.random() - 0.5) * 0.01,
          ],
          properties: {
            id: `point-${i}`,
            title: `监测点${i + 1}`,
            color: ["#52c41a", "#faad14", "#f5222d"][i % 3],
          },
        })),
        polygons: Array.from({ length: 5 }, (_, i) => ({
          coordinates: [
            this.generatePolygonCoords(
              122.14 + i * 0.005,
              29.95 + i * 0.005,
              0.002
            ),
          ],
          properties: {
            id: `polygon-${i}`,
            name: `区域${i + 1}`,
            color: ["#1890ff", "#52c41a", "#faad14", "#f5222d", "#722ed1"][i],
          },
        })),
        lines: Array.from({ length: 3 }, (_, i) => ({
          coordinates: this.generateLineCoords(122.14, 29.95, 0.01, 5 + i * 2),
          properties: {
            id: `line-${i}`,
            name: `线路${i + 1}`,
            color: ["#00ffff", "#00c3ff", "#23d0b3"][i],
          },
        })),
      };

      this.updateMapData(mockData);
    },

    /**
     * 生成多边形坐标
     */
    generatePolygonCoords(centerX, centerY, radius) {
      const coords = [];
      for (let i = 0; i <= 6; i++) {
        const angle = (i * Math.PI * 2) / 6;
        coords.push([
          centerX + radius * Math.cos(angle),
          centerY + radius * Math.sin(angle),
        ]);
      }
      return coords;
    },

    /**
     * 生成线坐标
     */
    generateLineCoords(startX, startY, step, count) {
      const coords = [];
      for (let i = 0; i < count; i++) {
        coords.push([
          startX + i * step + Math.random() * 0.002,
          startY + Math.sin(i) * 0.005 + Math.random() * 0.002,
        ]);
      }
      return coords;
    },

    /**
     * 模块切换
     */
    handleModuleClick(id) {
      this.activeModule = id;
      this.changeModule(id);
    },

    /**
     * 处理图层变化
     */
    handleLayerChange(layer) {
      this.setLayerVisibility({
        layerId: layer.id,
        visible: layer.visible,
      });
      // 同步标签图层
      const labelLayerId = layer.id.replace("-layer", "-label-layer");
      this.setLayerVisibility({
        layerId: labelLayerId,
        visible: layer.visible,
      });
      this.saveLayerVisibility();
    },

    /**
     * 切换标签图层
     */
    toggleLabelsLayer(checked) {
      Object.values(LAYER_IDS).forEach((layerId) => {
        if (layerId.includes("label")) {
          this.setLayerVisibility({
            layerId: layerId,
            visible: checked,
          });
        }
      });
      this.saveLayerVisibility();
    },

    /**
     * 显示所有图层
     */
    showAllLayers() {
      this.dataLayers.forEach((layer) => {
        layer.visible = true;
      });
      this.labelsVisible = true;
      this.setAllLayersVisibility(true);
      this.saveLayerVisibility();
    },

    /**
     * 隐藏所有图层
     */
    hideAllLayers() {
      this.dataLayers.forEach((layer) => {
        layer.visible = false;
      });
      this.labelsVisible = false;
      this.setAllLayersVisibility(false);
      this.saveLayerVisibility();
    },

    /**
     * 保存图层可见性到本地存储
     */
    saveLayerVisibility() {
      const visibility = {};
      this.dataLayers.forEach((layer) => {
        visibility[layer.id] = layer.visible;
      });
      visibility.labels = this.labelsVisible;
      storage.set(STORAGE_KEYS.LAYER_VISIBILITY, visibility);
    },

    /**
     * 处理地图元素点击
     */
    handleMapElementClick({ type, properties }) {
      const titleMap = {
        [MAP_ELEMENT_TYPES.POINT]: `监测点详情: ${
          properties.title || "未知点位"
        }`,
        [MAP_ELEMENT_TYPES.LINE]: `线路详情: ${properties.name || "未知线路"}`,
        [MAP_ELEMENT_TYPES.POLYGON]: `区域详情: ${
          properties.name || "未知区域"
        }`,
      };

      this.dialogTitle = titleMap[type] || "元素详情";
      this.dialogContent = `
        <p>名称: <strong>${
          properties.title || properties.name || "未知元素"
        }</strong></p>
        <p>元素ID: ${properties.id}</p>
        <p>类型: ${type}</p>
      `;
      this.dialogVisible = true;
    },

    /**
     * 刷新数据
     */
    refreshData() {
      this.statistics.onlineDevices = 120 + Math.floor(Math.random() * 20);
      this.statistics.alertCount = Math.floor(Math.random() * 10);

      if (this.$refs.pieChart) {
        this.$refs.pieChart.refresh();
      }
      if (this.$refs.lineChart) {
        this.$refs.lineChart.refresh();
      }
    },

    /**
     * 格式化时间
     */
    formatTime(date) {
      const pad = (n) => n.toString().padStart(2, "0");
      return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
        date.getSeconds()
      )}`;
    },

    /**
     * 获取状态文本
     */
    getStatusText(status) {
      const statusMap = {
        running: "运行中",
        maintenance: "维护中",
        error: "故障",
      };
      return statusMap[status] || status;
    },

    /**
     * 获取级别文本
     */
    getLevelText(level) {
      const levelMap = {
        info: "一般",
        warning: "严重",
        error: "紧急",
      };
      return levelMap[level] || level;
    },

    /**
     * 清理资源
     */
    cleanup() {
      if (this.refreshTimer) {
        clearInterval(this.refreshTimer);
      }
      EventBus.$off(MAP_EVENTS.LOAD, this.loadMapData);
      EventBus.$off(MAP_EVENTS.ELEMENT_CLICKED, this.handleMapElementClick);
    },
  },
};
</script>


<style lang="scss" scoped>
.left-slide-in {
  animation: left-slide-in 1s forwards;
}
.left-slide-out {
  animation: left-slide-out 1s forwards;
}
.center-slide-in {
  animation: center-slide-in 1s forwards;
}
.center-slide-out {
  animation: center-slide-out 1s forwards;
}
.right-slide-in {
  animation: right-slide-in 1s forwards;
}
.right-slide-out {
  animation: right-slide-out 1s forwards;
}

@keyframes left-slide-in {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}
@keyframes left-slide-out {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-100%);
  }
}
@keyframes right-slide-in {
  from {
    transform: translateX(100%);
  }
  to {
    transform: translateX(0);
  }
}
@keyframes right-slide-out {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100%);
  }
}
@keyframes center-slide-in {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}
@keyframes center-slide-out {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(100%);
  }
}
// .fade-enter-active,
// .fade-leave-active {
//   transition: opacity 1s;
// }
// .fade-enter,
// .fade-leave-to {
//   opacity: 0;
// }
.dashboard {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #02052e;
  position: relative;
}

.header-left {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0 cw(20);

  .header-left-top {
    height: ch(45);
    font-size: font-cw(18);
    font-weight: 400;
    line-height: ch(45);
    color: rgba(0, 255, 255, 0.8);
    padding-left: cw(20);
  }

  .header-left-bottom {
    flex: 1;
    font-size: font-cw(18);
    display: flex;
    align-items: center;
    gap: cw(0);
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: cw(30);
  padding: 0 cw(20);
}

.map-container {
  height: 100%;
  width: 100%;
  position: absolute;
}

.content {
  overflow: hidden;
  flex: 1;
  display: flex;
  justify-content: space-between;
  background: #02052e;
}

.left-column,
.right-column {
  display: flex;
  flex-direction: column;
  gap: ch(20);
  width: cw(460);
  height: 100%;
  padding: cw(10);
  background: #02052e;
  z-index: 1;
}

.left-top {
  height: ch(300);
}

.left-bottom {
  height: ch(300);
}

.card4-item {
  background: url("@/assets/images/menu-link.png");
  background-size: 100% 100%;
  padding: ch(9) cw(35);
  border-radius: cw(4);
  cursor: pointer;
  font-size: font-cw(18);

  &:hover {
    background: url("@/assets/images/menu-hover.png");
    background-size: 100% 100%;
  }

  &.active {
    background: url("@/assets/images/menu-select.png");
    background-size: 100% 100%;
  }
}

.layer-control-panel {
  position: absolute;
  top: ch(110);
  right: cw(470);
  z-index: 100;
  width: cw(200);
}

.layer-controls {
  display: flex;
  flex-direction: column;
  gap: ch(10);
}

.layer-checkbox {
  display: block;
  margin-bottom: ch(8);

  ::v-deep .el-checkbox__label {
    color: #e6f7ff !important;
    font-size: font-cw(12) !important;
  }
}
.reset-button {
  font-size: font-cw(12) !important;
}

.layer-control-buttons {
  display: flex;
  gap: cw(8);
  margin-top: ch(10);

  .el-button {
    flex: 1;
    padding: ch(6) cw(8) !important;
    font-size: font-cw(12) !important;
    background: rgba(29, 168, 236, 0.2) !important;
    border: 1px solid rgba(29, 168, 236, 0.4) !important;
    color: #1da8ec !important;

    &:hover {
      background: rgba(29, 168, 236, 0.4) !important;
    }
  }
}

.center-column {
  margin-top: ch(730);
  height: ch(250);
  flex: 1;
  display: flex;
  gap: cw(20);
  padding: cw(10) cw(10) cw(30) cw(10);
  background: #02052e;
  z-index: 1;
}

.production-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: cw(20);
  height: 100%;
  align-items: center;
  justify-items: center;
}

.status-tag {
  padding: ch(2) cw(8);
  border-radius: cw(4);
  font-size: font-cw(12);

  &.status-running {
    background: rgba(82, 196, 26, 0.2);
    color: #52c41a;
  }

  &.status-maintenance {
    background: rgba(250, 173, 20, 0.2);
    color: #faad14;
  }

  &.status-error {
    background: rgba(245, 34, 45, 0.2);
    color: #f5222d;
  }
}

.level-tag {
  padding: ch(2) cw(8);
  border-radius: cw(4);
  font-size: font-cw(12);

  &.level-info {
    background: rgba(24, 144, 255, 0.2);
    color: #1890ff;
  }

  &.level-warning {
    background: rgba(250, 173, 20, 0.2);
    color: #faad14;
  }

  &.level-error {
    background: rgba(245, 34, 45, 0.2);
    color: #f5222d;
  }
}
</style>
