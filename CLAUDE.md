# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

Vue 2 大屏基础框架（大屏基础框架），用于工业安全监控和数据可视化。

## 命令

```bash
# 安装依赖
pnpm install

# 启动微应用开发服务器（端口 8080）
npm run serve

# 启动微组件开发
npm run dev

# 生产环境打包
npm run build


# 创建新微组件
npm run create
```

## 环境变量

复制 `.env.example` 到 `.env` 并配置：

| 变量                     | 说明                                                         |
| ------------------------ | ------------------------------------------------------------ |
| `VUE_APP_TIANDITU_TOKEN` | 天地图 API Token（从 https://console.tianditu.gov.cn/ 申请） |
| `VUE_APP_BASE_URL`       | API 基础路径                                                 |
| `PROXY_SERVER`           | 开发代理服务器地址                                           |
| `PROXY_COOKIE`           | 开发代理认证 Cookie                                          |

## 项目结构

```
src/
├── api/                    # API 接口层
│   ├── index.js           # 统一导出
│   ├── demo.js            # 示例 API
│   └── modules/           # 按业务模块拆分
│       ├── map.js         # 地图相关 API
│       └── statistics.js  # 统计相关 API
├── assets/
│   ├── images/            # 图片资源
│   ├── style/             # 旧版样式（兼容）
│   │   └── variable.scss  # SCSS 变量和混入
│   └── styles/            # 新版模块化样式
│       ├── _variables.scss
│       ├── _functions.scss
│       ├── _mixins.scss
│       └── index.scss
├── components/            # 全局组件
│   ├── business/          # 业务组件
│   └── common/            # 通用组件
├── config/                # 配置文件
│   ├── index.js           # 全局配置
│   └── map.js             # 地图配置
├── constants/             # 常量定义
│   ├── index.js
│   ├── api.js             # API 常量
│   └── map.js             # 地图常量
├── mixins/                # Vue mixins
│   ├── index.js
│   ├── resize.js          # 尺寸适配
│   └── chart.js           # 图表通用
├── store/                 # Vuex 状态管理
│   ├── index.js
│   └── modules/
│       ├── app.js         # 应用状态
│       ├── map.js         # 地图状态
│       └── demo.js        # 示例数据
├── utils/                 # 工具函数
│   ├── index.js           # 统一导出
│   ├── axios.js           # HTTP 请求
│   ├── format.js          # 格式化工具
│   ├── storage.js         # 本地存储
│   ├── size.js            # 尺寸计算
│   ├── eventBus.js        # 事件总线
│   └── cancelRepeatRequest.js
├── views/
│   ├── Home.vue
│   └── bigScreen/
│       ├── components/    # 页面组件
│       └── demo*/         # 布局示例
└── router/
    └── index.js
```

## 架构说明

### 构建系统

1. **rsbuild.config.js** - 主应用构建（微应用模式）

   - 使用 Rsbuild + Vue 2 插件
   - 外部化：Vue、Vuex、Vue Router、Element UI、Vant、jQuery

2. **rspack.config.demo.js** - 微组件构建
   - 使用 Rspack + vue-loader
   - 从 `src/modules/` 构建到 `modules/`
   - UMD 格式输出

### 响应式设计

基于 1920x1080 基准分辨率，使用 SCSS 函数：

```scss
// 计算宽度
width: cw(400); // → calc(400 / 1920) * 100vw

// 计算高度
height: ch(300); // → calc(300 / 1080) * 100vh

// 字体大小
font-size: font-cw(18, 10); // 带最小值限制
```

JS 等效方法：`getCw()`、`getCh()`、`getFontSize()`（见 `utils/size.js`）

### 地图集成

使用 Maplibre GL 进行地理可视化：

- 地图实例存储在 Vuex（`state.map.instance`）
- 自定义图层：`custom-points-layer`、`custom-polygons-layer`、`custom-lines-layer`
- 图层可见性通过 Vuex actions 控制
- 使用天地图瓦片（通过 `VUE_APP_TIANDITU_TOKEN` 配置）

```javascript
// 初始化地图
this.initMap({
  container: this.$refs.mapContainer,
  center: [122.14, 29.95], // 可选
  zoom: 15, // 可选
});
```

### 组件通信

EventBus 模式（`utils/eventBus.js`）：

- `moduleChanged` - 模块切换
- `mapLoaded` - 地图加载完成
- `mapElementClicked` - 地图元素点击

### 状态管理

Vuex 模块：

- **app** - 当前激活模块状态
- **map** - 地图实例、图层可见性、下钻弹窗状态
- **demo** - 示例数据

## 开发规范

### Vue 2 Options API

项目全程使用 Vue 2 Options API 风格。

### 图表组件

`Chart.vue` 组件接受 `options` 函数 prop：

```vue
<Chart :options="getChartOptions" />

<script>
methods: {
  getChartOptions() {
    return { /* ECharts 配置 */ }
  }
}
</script>
```

### 使用 Mixins

```javascript
import { resizeMixin, chartMixin } from "@/mixins";

export default {
  mixins: [resizeMixin, chartMixin],

  methods: {
    // 可覆盖 onResize 回调
    onResize() {
      this.resizeChart();
    },
  },
};
```

### 工具函数

```javascript
// 格式化
import { formatNumber, formatPercent, formatDate } from "@/utils";

// 存储
import { local, session } from "@/utils";
local.set("key", { data: "value" });
const data = local.get("key");
```

### API 调用

```javascript
import { getMapPoints, getMaintenanceStats } from "@/api";

// 使用
const points = await getMapPoints({ region: "330100" });
```
