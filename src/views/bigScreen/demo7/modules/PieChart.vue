/**
 * 饼图组件
 * @description 使用 ECharts 绑制的饼图
 */
<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script>
import * as echarts from 'echarts'
import { CHART_CONFIG, THEME_CONFIG } from '@/config'

export default {
  name: 'PieChart',

  props: {
    data: {
      type: Array,
      default: () => []
    }
  },

  data() {
    return {
      chart: null
    }
  },

  watch: {
    data: {
      handler: 'updateChart',
      immediate: true,
      deep: true
    }
  },

  mounted() {
    this.initChart()
    window.addEventListener('resize', this.handleResize)
  },

  beforeDestroy() {
    this.destroyChart()
    window.removeEventListener('resize', this.handleResize)
  },

  methods: {
    initChart() {
      if (!this.$refs.chartRef) return

      this.chart = echarts.init(this.$refs.chartRef)
      this.updateChart()

      // 监听点击事件
      this.chart.on('click', (params) => {
        this.$emit('click', params)
      })
    },

    updateChart() {
      if (!this.chart || !this.data.length) return

      const option = {
        backgroundColor: CHART_CONFIG.backgroundColor,
        tooltip: {
          trigger: 'item',
          formatter: '{b}: {c} ({d}%)',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          borderColor: THEME_CONFIG.borders.highlight,
          textStyle: {
            color: '#fff'
          }
        },
        legend: {
          orient: 'vertical',
          right: '5%',
          top: 'center',
          textStyle: {
            color: THEME_CONFIG.text.primary,
            fontSize: 12
          }
        },
        series: [
          {
            name: '设备状态',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['40%', '50%'],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: 'transparent',
              borderWidth: 2
            },
            label: {
              show: true,
              position: 'center',
              formatter: () => {
                const total = this.data.reduce((sum, item) => sum + item.value, 0)
                return `{total|${total}}\n{label|设备总数}`
              },
              rich: {
                total: {
                  fontSize: 24,
                  fontWeight: 'bold',
                  color: THEME_CONFIG.text.primary
                },
                label: {
                  fontSize: 12,
                  color: THEME_CONFIG.text.secondary,
                  padding: [5, 0, 0, 0]
                }
              }
            },
            emphasis: {
              label: {
                show: true
              }
            },
            labelLine: {
              show: false
            },
            data: this.data.map(item => ({
              value: item.value,
              name: item.name,
              itemStyle: { color: item.color }
            }))
          }
        ]
      }

      this.chart.setOption(option)
    },

    handleResize() {
      this.chart?.resize()
    },

    refresh() {
      this.updateChart()
    },

    destroyChart() {
      if (this.chart) {
        this.chart.dispose()
        this.chart = null
      }
    }
  }
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
}
</style>
