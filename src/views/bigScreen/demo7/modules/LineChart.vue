/**
 * 折线图组件
 * @description 使用 ECharts 绑制的折线图
 */
<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script>
import * as echarts from 'echarts'
import { CHART_CONFIG, THEME_CONFIG } from '@/config'

export default {
  name: 'LineChart',

  props: {
    data: {
      type: Object,
      default: () => ({ hours: [], values: [] })
    },
    title: {
      type: String,
      default: '趋势'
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
      if (!this.chart || !this.data.hours.length) return

      const { hours, values } = this.data

      const option = {
        backgroundColor: 'transparent',
        tooltip: {
          trigger: 'axis',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          borderColor: THEME_CONFIG.borders.highlight,
          textStyle: {
            color: '#fff'
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          top: '10%',
          containLabel: true
        },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: hours,
          axisLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.2)'
            }
          },
          axisLabel: {
            color: THEME_CONFIG.text.secondary,
            fontSize: 10
          }
        },
        yAxis: {
          type: 'value',
          axisLine: {
            show: false
          },
          axisLabel: {
            color: THEME_CONFIG.text.secondary,
            fontSize: 10
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.1)'
            }
          }
        },
        series: [
          {
            name: this.title,
            type: 'line',
            smooth: true,
            symbol: 'circle',
            symbolSize: 6,
            sampling: 'lttb',
            itemStyle: {
              color: THEME_CONFIG.screen.neonBlue
            },
            lineStyle: {
              width: 2,
              color: THEME_CONFIG.screen.neonBlue
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(0, 195, 255, 0.3)' },
                { offset: 1, color: 'rgba(0, 195, 255, 0.05)' }
              ])
            },
            data: values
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
