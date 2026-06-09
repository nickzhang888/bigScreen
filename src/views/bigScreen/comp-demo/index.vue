<template>
  <div class="component-showcase">
    <!-- 头部导航 -->
    <header class="showcase-header">
      <h1>大屏组件展示平台</h1>
      <div class="search-box">
        <input v-model="searchQuery" type="text" placeholder="搜索组件..." class="search-input" />
      </div>
    </header>

    <!-- 分类筛选 -->
    <div class="category-filter">
      <button v-for="category in categories" :key="category.value"
        :class="['category-btn', { active: selectedCategory === category.value }]"
        @click="selectedCategory = category.value">
        {{ category.label }}
      </button>
    </div>

    <!-- 组件展示区域 -->
    <div class="components-grid">
      <div v-for="component in filteredComponents" :key="component.name" class="component-card"
        @click="selectedComponent = component">
        <h3>{{ component.name }}</h3>
        <p class="component-desc">{{ component.description }}</p>
        <div class="component-category">{{ getCategoryLabel(component.category) }}</div>
      </div>
    </div>

    <!-- 组件详情弹窗 -->
    <div v-if="selectedComponent" class="component-detail-modal" @click.self="selectedComponent = null">
      <div class="modal-content">
        <div class="modal-header">
          <h2>{{ selectedComponent.name }}</h2>
          <button class="close-btn" @click="selectedComponent = null">×</button>
        </div>

        <div class="modal-body">
          <!-- 组件描述 -->
          <section class="section">
            <h3>组件描述</h3>
            <p>{{ selectedComponent.description }}</p>
          </section>

          <!-- 组件演示 -->
          <section class="section">
            <h3>交互演示</h3>
            <div class="demo-container">
              <!-- 根据选择的组件渲染对应的演示 -->
              <LeftCenter v-if="selectedComponent.name === 'CustomSwiper'" :style="{ height: $ch(320) + 'px' }" />
              <component-demo v-else :component-name="selectedComponent.name" style="max-height: 400px;" />
            </div>
          </section>

          <!-- 参数列表 -->
          <section class="section">
            <h3>参数列表</h3>
            <div class="params-table">
              <table>
                <thead>
                  <tr>
                    <th>参数名</th>
                    <th>类型</th>
                    <th>默认值</th>
                    <th>说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="param in selectedComponent.params" :key="param.name">
                    <td><code>{{ param.name }}</code></td>
                    <td>{{ param.type }}</td>
                    <td><code>{{ param.default }}</code></td>
                    <td>{{ param.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- 方法说明 -->
          <section v-if="selectedComponent.methods && selectedComponent.methods.length > 0" class="section">
            <h3>方法说明</h3>
            <div class="methods-table">
              <table>
                <thead>
                  <tr>
                    <th>方法名</th>
                    <th>参数</th>
                    <th>返回值</th>
                    <th>功能描述</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="method in selectedComponent.methods" :key="method.name">
                    <td><code>{{ method.name }}</code></td>
                    <td><code>{{ method.params.join(', ') }}</code></td>
                    <td>{{ method.return || '-' }}</td>
                    <td>{{ method.description }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- 事件和插槽 -->
          <section v-if="selectedComponent.events || selectedComponent.slots" class="section">
            <h3>事件和插槽</h3>

            <div v-if="selectedComponent.events && selectedComponent.events.length > 0" class="subsection">
              <h4>事件</h4>
              <div class="events-table">
                <table>
                  <thead>
                    <tr>
                      <th>事件名</th>
                      <th>参数</th>
                      <th>说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="event in selectedComponent.events" :key="event.name">
                      <td><code>{{ event.name }}</code></td>
                      <td><code>{{ event.params.join(', ') }}</code></td>
                      <td>{{ event.description }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div v-if="selectedComponent.slots && selectedComponent.slots.length > 0" class="subsection">
              <h4>插槽</h4>
              <div class="slots-table">
                <table>
                  <thead>
                    <tr>
                      <th>插槽名</th>
                      <th>说明</th>
                      <th>示例</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="slot in selectedComponent.slots" :key="slot.name">
                      <td><code>{{ slot.name || 'default' }}</code></td>
                      <td>{{ slot.description }}</td>
                      <td>
                        <pre><code>{{ slot.example }}</code></pre>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import { h } from 'vue'
import LeftCenter from '../demo/modules/LeftCenter.vue';
// 导入各组件用于演示
import AutoScrollTable from '../components/AutoScrollTable.vue'
import BerthCardList from '../components/BerthCardList.vue'
import Card from '../components/Card.vue'
import Chart from '../components/Chart.vue'
import CustomSwiper from '../components/CustomSwiper.vue'
import Header from '../components/Header.vue'
import LabelItem from '../components/LabelItem.vue'
import MapContainer from '../components/MapContainer.vue'
import StatusMatrix from '../components/StatusMatrix.vue'
import VideoPlayer from '../components/VideoPlayer.vue'

export default {
  name: 'ComponentShowcase',
  components: {
    // 动态组件演示器
    'component-demo': {
      props: ['componentName'],
      render(h) {
        // 根据组件名渲染对应的演示组件
        const componentProps = this.getComponentProps()
        return h(this.getComponentInstance(), componentProps)
      },
      methods: {
        getComponentInstance() {
          const componentMap = {
            'AutoScrollTable': AutoScrollTable,
            'BerthCardList': BerthCardList,
            'Card': Card,
            'Chart': Chart,
            'CustomSwiper': CustomSwiper,
            'Header': Header,
            'LabelItem': LabelItem,
            'MapContainer': MapContainer,
            'StatusMatrix': StatusMatrix,
            'VideoPlayer': VideoPlayer
          }
          return componentMap[this.componentName] || Card
        },
        getComponentProps() {
          // 为每个组件提供演示用的props
          const propsMap = {
            'AutoScrollTable': {
              props: {
                columns: [
                  { title: '设备名称', dataIndex: 'name' },
                  { title: '状态', dataIndex: 'status' },
                  { title: '数值', dataIndex: 'value' },
                  { title: '更新时间', dataIndex: 'time' }
                ],
                dataSource: Array.from({ length: 20 }, (_, i) => ({
                  name: `设备-${i + 1}`,
                  status: i % 3 === 0 ? '正常' : '警告',
                  value: Math.random().toFixed(2) * 100,
                  time: new Date().toLocaleTimeString()
                })),
                height: 200
              }
            },
            'BerthCardList': {
              props: {
                list: [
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
              }
            },
            'Card': {
              props: { title: '卡片标题示例' },
              scopedSlots: {
                // 自定义插槽示例
                default: () => h('div', { style: { height: '200px' } }, `卡片内容示例${this.componentName}`)
              }
            },
            'Chart': {
              props: {
                options: () => ({
                  grid: {
                    top: 10,
                    bottom: 0,
                    left: 0,
                    right: 0
                  },
                  tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                      type: 'shadow'
                    }
                  },
                  // 分类
                  legend: {
                    data: ['隐患数量', '整改数量'],
                    textStyle: {
                      color: '#3FC2FF',
                      fontSize: this.$cw(12)
                    },
                    itemWidth: this.$cw(10),
                    itemHeight: this.$cw(10),
                    itemGap: this.$cw(20),
                    top: this.$cw(10),
                  },
                  xAxis: {
                    type: 'category',
                    // 设置X轴字体颜色
                    axisLabel: {
                      color: '#0080ff',
                      fontSize: this.$cw(12),
                      // 旋转角度
                      rotate: -45,
                    },
                    axisLine: {
                      lineStyle: {
                        color: '#0080ff'
                      }
                    },
                    data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
                  },
                  yAxis: {
                    type: 'value',
                    // 设置Y轴字体颜色
                    axisLabel: {
                      color: '#0080ff',
                      fontSize: this.$cw(12)
                    },
                    // 设置Y轴轴线颜色
                    axisLine: {
                      show: true,
                      lineStyle: {
                        color: '#0080ff'
                      }
                    },
                    // 不显示分割线
                    splitLine: {
                      show: false
                    }
                  },
                  series: [
                    {
                      name: '隐患数量',
                      data: [50, 60, 80, 20, 42, 60, 23, 55, 86, 76, 10, 33], // 模拟数据，可根据实际情况修改
                      type: 'line',
                      // 设置单个柱子宽度
                      barWidth: this.$cw(10),
                      itemStyle: {
                        color: new echarts.graphic.LinearGradient(
                          0, 0, 0, 1,
                          [
                            { offset: 0, color: '#00bfff' },
                            { offset: 1, color: '#0080ff' }
                          ]
                        ) // 柱状图颜色，设置为渐变色，与图中蓝色风格匹配
                      }
                    }
                  ],
                }),
                chartHeight: '400px'
              }
            },
            'CustomSwiper': {
              props: {
                swiperItems: [{
                  title: '这是标题1',
                  desc: '这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊',
                  img: "https://img.js.design/assets/img/65a6420445ba5be6d70635d5.png#c1d03497a59adb85dd449bd9d83420ae"
                },
                {
                  title: '这是标题2',
                  desc: '这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊',
                  img: "https://img.js.design/assets/img/65a6420445ba5be6d70635d5.png#c1d03497a59adb85dd449bd9d83420ae"
                },
                {
                  title: '这是标题3',
                  desc: '这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊',
                  img: "https://img.js.design/assets/img/65a6420445ba5be6d70635d5.png#c1d03497a59adb85dd449bd9d83420ae"
                }
                ],
                direction: 'horizontal',
                scopedSlots: {
                  default: () => `slot内容示例${this.componentName}`
                }
              }
            },
            'Header': {
              props: { title: '大数据可视化看板' }
            },
            'LabelItem': {
              props: {
                title: '数据统计',
                content: '12345',
                unit: '个',
                direction: 'horizontal'
              }
            },
            'StatusMatrix': {
              props: {
                columns: [
                  '中际化工',
                  '中谷储运',
                  '金泰石化',
                  '纳海油污',
                  '世纪太平洋',
                  '大鼎油储',
                  '浙江建桥'
                ],
                tableData: [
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
            'VideoPlayer': {
              props: {
                url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
                isLive: false,
                playerId: 'my-player'
              }
            }
          }
          return propsMap[this.componentName] || {}
        }
      }
    },
    LeftCenter
  },
  data() {
    return {
      searchQuery: '',
      selectedCategory: 'all',
      selectedComponent: null,
      categories: [
        { label: '全部', value: 'all' },
        { label: '布局', value: 'layout' },
        { label: '数据展示', value: 'data' },
        { label: '媒体', value: 'media' },
        { label: '地图', value: 'map' },
        { label: '其他', value: 'other' }
      ],
      // 组件数据
      components: [
        {
          name: 'AutoScrollTable',
          description: '自动滚动表格组件，支持表头显示和鼠标悬停控制',
          category: 'data',
          params: [
            { name: 'dataSource', type: 'Array', default: '[]', description: '表格数据数组' },
            { name: 'columns', type: 'Array', default: '[]', description: '表头配置数组' },
            { name: 'showHeader', type: 'Boolean', default: 'true', description: '是否显示表头' },
            { name: 'speed', type: 'Number', default: '50', description: '滚动速度（像素/秒）' },
            { name: 'height', type: 'Number', default: '250', description: '滚动内容高度（像素）' }
          ],
          methods: [
            { name: 'startScroll', params: [], return: 'void', description: '开始自动滚动' },
            { name: 'stopScroll', params: [], return: 'void', description: '停止自动滚动' }
          ]
        },
        {
          name: 'BerthCardList',
          description: '泊位卡片列表组件，支持自动无缝滚动和状态显示',
          category: 'data',
          params: [
            { name: 'list', type: 'Array', default: '[]', description: '泊位数据列表' },
            { name: 'speed', type: 'Number', default: '30', description: '滚动速度（像素/秒）' },
            { name: 'interval', type: 'Number', default: '1000', description: '滚动间隔（毫秒）' }
          ],
          methods: [
            { name: 'startScroll', params: [], return: 'void', description: '开始滚动' },
            { name: 'stopScroll', params: [], return: 'void', description: '停止滚动' },
          ]
        },
        {
          name: 'Card',
          description: '通用卡片组件，支持多种样式变体（default/new）',
          category: 'layout',
          params: [
            { name: 'title', type: 'String', default: '', description: '卡片标题' },
            { name: 'showTitle', type: 'Boolean', default: 'true', description: '是否显示标题' },
            { name: 'variant', type: 'String', default: 'default', description: '样式变体：default（标题在内部）/ new（标题在外部）' },
            { name: 'showCorner', type: 'Boolean', default: 'true', description: '是否显示四角装饰' },
            { name: 'cornerColor', type: 'String', default: '#05EFFC', description: '角标颜色' },
            { name: 'cornerSize', type: 'String', default: '0.75vw', description: '角标大小' },
            { name: 'borderColor', type: 'String', default: 'rgba(29, 168, 236, 0.5)', description: '边框颜色' },
            { name: 'backgroundColor', type: 'String', default: '', description: '背景颜色（不设置则使用默认）' },
            { name: 'titleIcon', type: 'String', default: '', description: '标题图标（仅 default 变体）' },
          ],
          slots: [
            { name: 'default', description: '卡片内容区域', example: '<template v-slot:default>卡片内容</template>' },
            { name: 'title', description: '标题右侧自定义内容（仅 new 变体）', example: '<template #title><span>自定义</span></template>' }
          ]
        },
        {
          name: 'Chart',
          description: '基于ECharts的图表组件，支持各种图表类型',
          category: 'data',
          params: [
            { name: 'options', type: 'Function', required: true, description: 'ECharts配置项函数' },
            { name: 'chartWidth', type: 'String', default: '100%', description: '图表宽度' },
            { name: 'chartHeight', type: 'String', default: '100%', description: '图表高度' }
          ],
          methods: [
            { name: 'initChart', params: [], return: 'void', description: '初始化图表' },
            { name: 'updateChart', params: [], return: 'void', description: '更新图表数据' }
          ]
        },
        {
          name: 'CustomSwiper',
          description: '自定义轮播组件，支持水平和垂直方向',
          category: 'layout',
          params: [
            { name: 'list', type: 'Array', default: '[]', description: '轮播数据列表' },
            { name: 'direction', type: 'String', default: 'horizontal', description: '轮播方向（horizontal/vertical）' },
            { name: 'autoplay', type: 'Boolean', default: 'true', description: '是否自动播放' },
            { name: 'interval', type: 'Number', default: '3000', description: '自动播放间隔（毫秒）' }
          ],
          events: [
            { name: 'change', params: ['currentIndex'], description: '轮播切换时触发' }
          ],
          slots: [
            { name: 'default', description: '轮播项内容', example: '<template v-slot:default="{ item }">\n  {{ item.content }}\n</template>' }
          ]
        },
        {
          name: 'Header',
          description: '大屏头部组件，包含标题和时间显示',
          category: 'layout',
          params: [
            { name: 'title', type: 'String', default: '大数据可视化看板', description: '页面标题' },
            { name: 'color', type: 'String', default: '#fff', description: '字体颜色' },
            { name: 'showTime', type: 'Boolean', default: 'true', description: '是否显示时间' },
            { name: 'backgroundColor', type: 'String', default: '#0f1c2c', description: '背景颜色' }
          ],
          slots: [
            { name: 'left', description: '左侧自定义内容', example: '<template v-slot:left><img src="logo.png" /></template>' }
          ]
        },
        {
          name: 'LabelItem',
          description: '数据标签组件，用于显示标题和数值，支持横向/纵向布局',
          category: 'data',
          params: [
            { name: 'title', type: 'String', default: '', description: '主标题' },
            { name: 'secondTitle', type: 'String', default: '', description: '副标题' },
            { name: 'content', type: 'String/Number', default: '', description: '内容数值' },
            { name: 'unit', type: 'String', default: '', description: '单位' },
            { name: 'direction', type: 'String', default: 'horizontal', description: '布局方向：horizontal（横向）/ vertical（纵向）' },
            { name: 'numberColor', type: 'String', default: 'linear-gradient(180deg, #1994E0 38.49%, #19DAE0 100%)', description: '数字颜色（支持渐变）' },
            { name: 'numberSize', type: 'String', default: '2.5vw', description: '数字大小' },
            { name: 'labelSize', type: 'String', default: '1vw', description: '标签大小' },
            { name: 'labelFloat', type: 'String', default: 'left', description: '标签对齐方式（left/center/right）' },
            { name: 'showImage', type: 'Boolean', default: 'false', description: '是否显示图片' },
            { name: 'imageSrc', type: 'String', default: '', description: '图片地址' },
            { name: 'imageStyle', type: 'Object', default: '{ width: "132px", height: "98px" }', description: '图片样式' }
          ]
        },
        {
          name: 'MapContainer',
          description: '地图容器组件，集成地图实例和事件处理',
          category: 'map',
          methods: [
            { name: 'initMap', params: ['container'], return: 'void', description: '初始化地图' }
          ],
          events: [
            { name: 'mapElementClicked', params: ['properties'], description: '地图元素点击事件' }
          ]
        },
        {
          name: 'StatusMatrix',
          description: '状态矩阵表格组件，用于显示多行多列数据',
          category: 'data',
          params: [
            { name: 'columns', type: 'Array', default: '[]', description: '列名数组' },
            { name: 'tableData', type: 'Array', default: '[]', description: '表格数据数组' }
          ],
          methods: [
            { name: 'formatValue', params: ['val'], return: 'String', description: '格式化数值显示' }
          ]
        },
        {
          name: 'VideoPlayer',
          description: '视频播放器组件，基于xgplayer',
          category: 'media',
          params: [
            { name: 'url', type: 'String', required: true, description: '视频地址' },
            { name: 'isLive', type: 'Boolean', default: 'false', description: '是否直播流' },
            { name: 'autoplay', type: 'Boolean', default: 'true', description: '是否自动播放' },
            { name: 'width', type: 'String', default: '100%', description: '播放器宽度' },
            { name: 'height', type: 'String', default: '100%', description: '播放器高度' },
            { name: 'playerId', type: 'String', default: 'video-player', description: '播放器ID' }
          ],
          methods: [
            { name: 'initPlayer', params: [], return: 'void', description: '初始化播放器' }
          ]
        }
      ]
    }
  },
  computed: {
    filteredComponents() {
      let filtered = this.components

      // 按分类筛选
      if (this.selectedCategory !== 'all') {
        filtered = filtered.filter(comp => comp.category === this.selectedCategory)
      }

      // 按搜索关键词筛选
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(comp =>
          comp.name.toLowerCase().includes(query) ||
          comp.description.toLowerCase().includes(query) ||
          this.getCategoryLabel(comp.category).toLowerCase().includes(query)
        )
      }

      return filtered
    }
  },
  methods: {
    getCategoryLabel(categoryValue) {
      const category = this.categories.find(c => c.value === categoryValue)
      return category ? category.label : categoryValue
    }
  }
}
</script>

<style lang="scss" scoped>
.component-showcase {
  background-color: #03061a;
  color: #fff;
  min-height: 100vh;
  padding: 20px;

  .showcase-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    h1 {
      font-size: 32px;
      margin: 0;
      background: linear-gradient(180deg, #1994E0 38.49%, #19DAE0 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .search-box {
      width: 300px;

      .search-input {
        width: 100%;
        padding: 10px 15px;
        background-color: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        color: #fff;
        font-size: 16px;

        &::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
      }
    }
  }

  .category-filter {
    display: flex;
    gap: 15px;
    margin-bottom: 30px;

    .category-btn {
      padding: 8px 20px;
      background-color: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 20px;
      color: #fff;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background-color: rgba(255, 255, 255, 0.2);
      }

      &.active {
        background-color: #1994E0;
        border-color: #1994E0;
      }
    }
  }

  .components-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 20px;

    .component-card {
      background: linear-gradient(180deg, rgba(5, 24, 58, 0.9) 0%, rgba(4, 11, 52, 0.9) 100%);
      border: 1px solid rgba(29, 168, 236, 0.4);
      border-radius: 8px;
      padding: 20px;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 4px;
        height: 100%;
        background: linear-gradient(180deg, #1994E0 38.49%, #19DAE0 100%);
      }

      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 20px rgba(25, 148, 224, 0.3);
        border-color: #1994E0;
      }

      h3 {
        margin: 0 0 10px 0;
        font-size: 20px;
        color: #19DAE0;
      }

      .component-desc {
        margin: 0 0 15px 0;
        color: rgba(255, 255, 255, 0.8);
        font-size: 14px;
      }

      .component-category {
        font-size: 12px;
        padding: 4px 12px;
        background-color: rgba(25, 148, 224, 0.2);
        border-radius: 12px;
        display: inline-block;
      }
    }
  }

  // 弹窗样式
  .component-detail-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    padding: 20px;

    .modal-content {
      background-color: #0a1630;
      border: 1px solid #1994E0;
      border-radius: 8px;
      width: 100%;
      max-width: 1000px;
      max-height: 90vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;

      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);

        h2 {
          margin: 0;
          color: #19DAE0;
          font-size: 24px;
        }

        .close-btn {
          width: 30px;
          height: 30px;
          border: none;
          background-color: transparent;
          color: #fff;
          font-size: 24px;
          cursor: pointer;
          transition: color 0.3s ease;

          &:hover {
            color: #19DAE0;
          }
        }
      }

      .modal-body {
        flex: 1;
        overflow-y: auto;
        padding: 20px;

        .section {
          margin-bottom: 30px;

          h3 {
            color: #19DAE0;
            margin-bottom: 15px;
            font-size: 18px;
            border-left: 3px solid #19DAE0;
            padding-left: 10px;
          }

          h4 {
            color: #fff;
            margin: 20px 0 10px 0;
            font-size: 16px;
          }

          p {
            color: rgba(255, 255, 255, 0.8);
            line-height: 1.6;
          }

          .demo-container {
            width: 100%;
            background-color: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 6px;
            padding: 20px;
            height: ch(330);
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .params-table,
          .methods-table,
          .events-table,
          .slots-table {
            overflow-x: auto;

            table {
              width: 100%;
              border-collapse: collapse;

              th,
              td {
                padding: 12px;
                text-align: left;
                border-bottom: 1px solid rgba(255, 255, 255, 0.1);
              }

              th {
                background-color: rgba(25, 148, 224, 0.2);
                color: #19DAE0;
                font-weight: 600;
              }

              td {
                color: rgba(255, 255, 255, 0.8);

                code {
                  background-color: rgba(255, 255, 255, 0.1);
                  padding: 2px 6px;
                  border-radius: 3px;
                  font-family: 'Courier New', monospace;
                }

                pre {
                  margin: 0;
                  overflow-x: auto;

                  code {
                    background-color: transparent;
                    padding: 0;
                  }
                }
              }

              tr:hover td {
                background-color: rgba(255, 255, 255, 0.05);
              }
            }
          }
        }
      }
    }
  }
}

// 滚动条样式
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb {
  background: rgba(25, 148, 224, 0.5);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(25, 148, 224, 0.8);
}
</style>