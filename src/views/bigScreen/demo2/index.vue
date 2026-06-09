<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-10 14:27:07
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2026-04-28 09:30:00
-->
<template>
  <div class="dashboard">
    <div class="map-container">
      <Map />
    </div>
    <!-- 头部 -->
    <Header title="看板名称" backgroundColor="#02052E">
      <template #left>
        <div class="header-left">
          <div class="header-left-top">26℃ 多云 （2.8m/s）东风(NNE)</div>
          <div class="header-left-bottom ">
            <div class="card4-item" v-for="item in 4" :key="item" @click="handleClick(item)"
              :class="{ 'active': item === activeModule }">模块{{ item }}</div>
          </div>
        </div>
      </template>
    </Header>
    <!-- 内容区 -->
    <main class="content">
      <!-- 图层控制面板 -->
      <div class="layer-control-panel">
        <Card title="图层控制">
          <div class="layer-controls">
            <el-checkbox v-model="pointsVisible" @change="togglePointsLayer" class="layer-checkbox">
              点图层
            </el-checkbox>
            <el-checkbox v-model="polygonsVisible" @change="togglePolygonsLayer" class="layer-checkbox">
              多边形图层
            </el-checkbox>
            <el-checkbox v-model="linesVisible" @change="toggleLinesLayer" class="layer-checkbox">
              线图层
            </el-checkbox>
            <el-checkbox v-model="labelsVisible" @change="toggleLabelsLayer" class="layer-checkbox">
              标签图层
            </el-checkbox>
            <div class="layer-control-buttons">
              <el-button size="small" @click="showAllLayers">显示全部</el-button>
              <el-button size="small" @click="hideAllLayers">隐藏全部</el-button>
            </div>
          </div>
        </Card>
      </div>

      <div class="left-column">
        <div class="left-top">
          <Card title="标题一" variant="new">
            <template #title>
              <el-select class="search-select" v-model="currentLeftTopComponent" size="mini" placeholder="请选择">
                <el-option label="模块A" value="LeftTop" />
                <el-option label="模块B" value="RightBottom" />
              </el-select>
            </template>
            <component :is="currentRightBottomComponent" :list="berthData" :columns="companyList"
              :table-data="statusData" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="标题二" variant="new">
            <component :is="currentLeftCenterComponent" :list="berthData" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="标题三" variant="new">
            <component :is="currentLeftBottomComponent" />
          </Card>
        </div>
      </div>
      <div class="center-column">
        <Card title="标题一" variant="new">
          <component :is="currentLeftTopComponent1" />
        </Card>
        <Card title="标题一" variant="new">
          <component :is="currentLeftTopComponent1" />
        </Card>
      </div>
      <div class="right-column">
        <div class="left-top">
          <Card title="标题一" variant="new">
            <component :is="currentRightTopComponent" @row-click="handleDeviceClick" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="标题二" variant="new">
            <component :is="currentRightCenterComponent" :list="berthData" @card-click="handleBerthClick" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="标题三" variant="new">
            <component :is="currentLeftTopComponent" :columns="companyList" :table-data="statusData"
              :list="berthData" />
          </Card>
        </div>
      </div>
    </main>
    <!-- 地图信息弹窗（在点位上方展示） -->
    <MapPopup ref="mapPopup" :map-instance="mapInstance" :title="mapPopupTitle">
      <div class="popup-custom-content">
        <div class="popup-field" v-for="field in mapPopupFields" :key="field.label">
          <span class="popup-field-label">{{ field.label }}</span>
          <span class="popup-field-value">{{ field.value }}</span>
        </div>
      </div>
    </MapPopup>

    <!-- 全屏弹窗（列表/卡片点击） -->
    <SciFiDialog :visible.sync="dialogVisible" :title="dialogTitle" width="500px" :closable="true"
      :close-on-click-overlay="true">
      <div v-html="dialogContent" slot="default"></div>
    </SciFiDialog>
  </div>
</template>
<script>
import Card from '../components/Card.vue';
import Header from '../components/Header.vue';
import Map from '../components/MapContainer.vue';
import LeftTop from '../demo/modules/LeftTop.vue';
import LeftBottom from '../demo/modules/LeftBottom.vue'
import RightCenter from '../demo/modules/RightCenter.vue';
import RightBottom from '../demo/modules/RightBottom.vue';
import RightTop from '../demo/modules/RightTop.vue';
import BerthCardList from '../components/BerthCardList.vue';
import StatusMatrix from '../components/StatusMatrix.vue';
import { mapState, mapActions } from 'vuex';
import { EventBus } from '@/utils/eventBus';
import SciFiDialog from '../components/SciFiDialog.vue';
import MapPopup from '../components/MapPopup.vue';
import { MAP_EVENTS } from '@/constants/map';

export default {
  name: 'Demo2',
  components: {
    Card,
    Header,
    Map,
    LeftBottom,
    RightCenter,
    RightBottom,
    RightTop,
    LeftTop,
    BerthCardList,
    StatusMatrix,
    SciFiDialog,
    MapPopup
  },
  data() {
    return {
      currentLeftTopComponent: 'StatusMatrix',
      currentLeftTopComponent1: 'LeftTop',
      currentLeftCenterComponent: 'RightTop',
      currentLeftBottomComponent: 'LeftBottom',
      currentRightTopComponent: 'RightCenter',
      currentRightCenterComponent: 'BerthCardList',
      currentRightBottomComponent: 'RightBottom',
      pointsVisible: true,    // 点图层可见性
      polygonsVisible: true,  // 多边形图层可见性
      linesVisible: true,     // 线图层可见性
      labelsVisible: true,    // 标签图层可见性

      // 地图弹窗
      mapPopupTitle: '',
      mapPopupFields: [],

      // 全屏弹窗
      dialogVisible: false,
      dialogTitle: '',
      dialogContent: '',

      berthData: [
        {
          status: 'running',        // 状态: running=橙色, 其他=蓝色
          statusText: '进行中',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        }
      ],
      // 列名：图片底部的公司名称
      companyList: [
        '中际化工',
        '中谷储运',
        '金泰石化',
        '纳海油污',
        '世纪太平洋',
        '大鼎油储',
        '浙江建桥'
      ],

      // 行数据：包含 Label、颜色配置、以及对应的数值数组
      statusData: [
        // {
        //   label: '其他',
        //   color: '#9aaab6', // 灰色
        //   values: [2, 1, 3, 1, 1, 0, 2] // 0 会自动转为 -
        // },
        // {
        //   label: '待确认',
        //   color: '#9faab6', // 灰色
        //   values: [2, 1, 3, 1, 1, 0, 2] // 0 会自动转为 -
        // },
        {
          label: '整改中',
          color: '#dca550', // 橙金色
          values: [4, 2, 0, 5, 0, 1, 1]
        },
        {
          label: '已整改',
          color: '#22aaff', // 亮蓝色
          values: [10, 12, 13, 8, 7, 20, 14]
        },
        {
          label: '已验收',
          color: '#23d0b3', // 青绿色
          values: [9, 12, 11, 7, 7, 19, 14]
        }
      ]
    }
  },
  computed: {
    ...mapState({
      activeModule: state => state.app.activeModule,
      mapInstance: state => state.map.instance,
    }),
  },
  methods: {
    ...mapActions({
      changeModule: 'app/changeModule',
    }),
    /**
 * 设备列表行点击 - 全屏弹窗
 */
    handleDeviceClick({ row, index }) {
      const statusMap = { '正常': '正常', '警告': '警告' }
      const statusColorMap = { '正常': '#52c41a', '警告': '#f5222d' }
      this.dialogTitle = '设备详情'
      this.dialogContent = `
        <div class="detail-section">
          <div class="detail-row">
            <span class="detail-label">设备名称</span>
            <span class="detail-value">${row.name}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">所在位置</span>
            <span class="detail-value">${row.value}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">运行状态</span>
            <span class="detail-value" style="color:${statusColorMap[row.status]}">${statusMap[row.status]}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">更新时间</span>
            <span class="detail-value">${row.time}</span>
          </div>
        </div>`
      this.dialogVisible = true
    },
    /**
  * 泊位卡片点击 - 全屏弹窗
  */
    handleBerthClick({ item, index }) {
      this.dialogTitle = '泊位作业详情'
      this.dialogContent = `
        <div class="detail-section">
          <div class="detail-row">
            <span class="detail-label">泊位名称</span>
            <span class="detail-value">${item.berthName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">作业状态</span>
            <span class="detail-value">${item.statusText}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">船舶名称</span>
            <span class="detail-value">${item.shipName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">作业编号</span>
            <span class="detail-value">${item.operationCode}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">作业类型</span>
            <span class="detail-value">${item.operationType}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">货物名称</span>
            <span class="detail-value">${item.cargoName}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">作业数量</span>
            <span class="detail-value">${item.quantity} ${item.unit}</span>
          </div>
        </div>`
      this.dialogVisible = true
    },
    showMapData() {
      // 示例点数据 - 在地图中心附近添加几个点
      const samplePoints = [
        {
          coordinates: [122.14287728680256, 29.95439033392877], // 地图中心点
          properties: { color: '#FF0000', title: '中心点' }
        },
        {
          coordinates: [122.14387728680256, 29.95439033392877], // 中心点右侧
          properties: { color: '#00FF00', title: '右侧点' }
        },
        {
          coordinates: [122.14187728680256, 29.95439033392877], // 中心点左侧
          properties: { color: '#0000FF', title: '左侧点' }
        },
        {
          coordinates: [122.14287728680256, 29.95539033392877], // 中心点上方
          properties: { color: '#FFFF00', title: '上方点' }
        },
        {
          coordinates: [122.14287728680256, 29.95339033392877], // 中心点下方
          properties: { color: '#FF00FF', title: '下方点' }
        }
      ];

      // 示例多边形数据 - 围绕中心点的几个多边形
      const samplePolygons = [
        {
          coordinates: [[
            [122.14237728680256, 29.95489033392877],
            [122.14337728680256, 29.95489033392877],
            [122.14337728680256, 29.95389033392877],
            [122.14237728680256, 29.95389033392877],
            [122.14237728680256, 29.95489033392877]
          ]],
          properties: { color: '#FF6600', name: '矩形区域1' }
        },
        {
          coordinates: [[
            [122.14187728680256, 29.95539033392877],
            [122.14287728680256, 29.95589033392877],
            [122.14137728680256, 29.95589033392877],
            [122.14187728680256, 29.95539033392877]
          ]],
          properties: { color: '#0066FF', name: '三角形区域' }
        }
      ];
      const sampleLines = [
        {
          coordinates: [
            [122.14287728680256, 29.95439033392877], // 中心点
            [122.14387728680256, 29.95439033392877]  // 右侧点
          ],
          properties: { color: '#FF0000', name: '连接线1' }
        },
        {
          coordinates: [
            [122.14287728680256, 29.95439033392877], // 中心点
            [122.14187728680256, 29.95439033392877]  // 左侧点
          ],
          properties: { color: '#00FF00', name: '连接线2' }
        },
        {
          coordinates: [
            [122.14287728680256, 29.95439033392877], // 中心点
            [122.14287728680256, 29.95539033392877], // 上方点
            [122.14387728680256, 29.95539033392877]  // 右上角点
          ],
          properties: { color: '#0000FF', name: '折线' }
        }
      ];

      // 添加示例数据到地图
      this.$store.dispatch('map/updateMapData', {
        points: samplePoints,
        polygons: samplePolygons,
        lines: sampleLines
      });
    },
    handleClick(item) {
      this.changeModule(item);
      if (item === 1) {
        this.currentLeftTopComponent = 'LeftTop';
        this.currentLeftCenterComponent = 'RightTop';
        this.currentLeftBottomComponent = 'LeftBottom';
        this.currentRightTopComponent = 'RightCenter';
        this.currentRightCenterComponent = '';
        this.currentRightBottomComponent = 'RightBottom';
      } else if (item === 2) {
        this.currentLeftTopComponent = 'RightBottom';
        this.currentLeftCenterComponent = '';
        this.currentLeftBottomComponent = 'RightTop';
        this.currentRightTopComponent = 'LeftTop';
        this.currentRightCenterComponent = '';
        this.currentRightBottomComponent = 'LeftTop';
      }
    },

    // 切换点图层可见性
    togglePointsLayer(checked) {
      // 控制点图层和点标签图层
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-points-layer',
        visible: checked
      });
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-points-label-layer',
        visible: checked
      });
      this.pointsVisible = checked;
    },

    // 切换多边形图层可见性
    togglePolygonsLayer(checked) {
      // 控制多边形图层和多边形标签图层
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-polygons-layer',
        visible: checked
      });
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-polygons-label-layer',
        visible: checked
      });
      this.polygonsVisible = checked;
    },

    // 切换线图层可见性
    toggleLinesLayer(checked) {
      // 控制线图层和线标签图层
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-lines-layer',
        visible: checked
      });
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-lines-label-layer',
        visible: checked
      });
      this.linesVisible = checked;
    },

    // 切换标签图层可见性
    toggleLabelsLayer(checked) {
      // 控制所有标签图层
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-points-label-layer',
        visible: checked
      });
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-polygons-label-layer',
        visible: checked
      });
      this.$store.dispatch('map/setLayerVisibility', {
        layerId: 'custom-lines-label-layer',
        visible: checked
      });
      this.labelsVisible = checked;
    },

    // 显示所有图层
    showAllLayers() {
      this.$store.dispatch('map/setAllLayersVisibility', true);
      this.pointsVisible = true;
      this.polygonsVisible = true;
      this.linesVisible = true;
      this.labelsVisible = true;
    },

    // 隐藏所有图层
    hideAllLayers() {
      this.$store.dispatch('map/setAllLayersVisibility', false);
      this.pointsVisible = false;
      this.polygonsVisible = false;
      this.linesVisible = false;
      this.labelsVisible = false;
    },

    /**
     * 地图元素点击 - 地图弹窗
     */
    handleMapElementClick({ type, properties, lngLat }) {
      if (!lngLat || !this.mapInstance) return

      if (this.$refs.mapPopup) {
        this.$refs.mapPopup.close()
      }

      const name = properties.title || properties.name || '未知元素'
      const typeLabel = { point: '点位', line: '线路', polygon: '区域' }[type]

      this.mapPopupTitle = name
      this.mapPopupFields = [
        { label: '编号', value: properties.id || '-' },
        { label: '类型', value: typeLabel }
      ]

      this.$nextTick(() => {
        if (this.$refs.mapPopup) {
          this.$refs.mapPopup.open([lngLat.lng, lngLat.lat])
        }
      })
    }
  },
  mounted() {
    // 监听地图加载完成事件
    EventBus.$on(MAP_EVENTS.LOAD, this.showMapData);
    // 监听地图元素点击事件
    EventBus.$on(MAP_EVENTS.ELEMENT_CLICKED, this.handleMapElementClick);
  },
  beforeDestroy() {
    EventBus.$off(MAP_EVENTS.LOAD, this.showMapData);
    EventBus.$off(MAP_EVENTS.ELEMENT_CLICKED, this.handleMapElementClick);
    if (this.$refs.mapPopup) {
      this.$refs.mapPopup.close();
    }
  }
};
</script>
<style lang="scss" scoped>
.dashboard {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #02052E;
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

.map-container {
  height: 100%;
  width: 100%;
  position: absolute;
}

.content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  // gap: cw(20);
  /* 列间距 */
  // padding: cw(10);
  background: #02052E;
}

.left-column,
.right-column {
  display: flex;
  flex-direction: column;
  gap: ch(20);
  width: cw(460);
  height: 100%;
  // border-radius: cw(4);
  padding: cw(10);
  background: #02052E;
  z-index: 1;
}

.left-top {
  height: ch(300);
}

.left-bottom {
  height: ch(300);
}

.card4 {
  position: relative;
  width: 100%;
  height: ch(140);
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: cw(20);

  &-item {
    background: url('@/assets/images/menu-link.png');
    background-size: 100% 100%;
    // border: 1px solid #1676A1;
    padding: ch(9) cw(35);
    border-radius: cw(4);
    cursor: pointer;
    font-size: font-cw(18);

    &:hover {
      background: url('@/assets/images/menu-hover.png');
      background-size: 100% 100%;
    }
  }

  &-item.active {
    background: url('@/assets/images/menu-select.png');
    background-size: 100% 100%;
  }
}

.layer-control-panel {
  position: absolute;
  top: ch(110);
  right: cw(470);
  z-index: 100;
  width: cw(200);

  .el-card {
    background: rgba(15, 44, 86, 0.8) !important;
    border: 1px solid rgba(29, 168, 236, 0.6) !important;
  }

  .el-card__header {
    background: rgba(29, 168, 236, 0.2) !important;
    color: #1da8ec;
    border-bottom: 1px solid rgba(29, 168, 236, 0.4) !important;
    padding: ch(10) cw(15) !important;
    font-size: font-cw(14) !important;
  }

  .el-card__body {
    padding: ch(15) cw(10) !important;
  }
}

.layer-controls {
  display: flex;
  flex-direction: column;
  gap: ch(10);
}

.layer-checkbox {
  display: block;
  margin-bottom: ch(8);

  .el-checkbox__label {
    color: #e6f7ff !important;
    font-size: font-cw(12) !important;
  }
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
  background: #02052E;
  z-index: 1;
}

.search-select {
  width: cw(120);
}

/* 新增样式覆盖 */
::v-deep .el-select {
  .el-input {
    font-size: 14px;
    font-weight: 700;
  }

  .el-select__caret {
    font-size: 14px;
  }

  // 输入框背景
  .el-input__inner {
    background-color: #0F2C56 !important;
    border: 2px solid rgba(29, 168, 236, 0.6) !important;
    color: rgba(29, 168, 236, 1) !important;
    border-radius: 4px;
    height: ch(28) !important;
    line-height: ch(28) !important;
    padding: 0 cw(15) !important;

    &::placeholder {
      color: rgba(29, 168, 236, 1);
    }
  }

  // 下拉箭头颜色
  .el-input__suffix {
    right: cw(5) !important;

    .el-icon-arrow-up {
      color: rgba(29, 168, 236, 1) !important;
    }
  }
}

// 地图弹窗自定义内容
.popup-custom-content {
  min-width: 160px;
}

.popup-field {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 3px 0;

  .popup-field-label {
    color: rgba(255, 255, 255, 0.5);
    font-size: 12px;
  }

  .popup-field-value {
    color: #e6f7ff;
    font-size: 12px;
    font-weight: 500;
  }
}
</style>

<style lang="scss">
// SciFiDialog 内详情样式
.detail-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-row {
  display: flex;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid rgba(0, 195, 255, 0.1);

  .detail-label {
    width: 100px;
    flex-shrink: 0;
    color: rgba(255, 255, 255, 0.5);
    font-size: 14px;
  }

  .detail-value {
    flex: 1;
    color: #e6f7ff;
    font-size: 14px;
    font-weight: 500;
  }
}
</style>
