<!--
 * @Descripttion: 图表组件
 * @Author: xianghaifeng
 * @Date: 2025-09-17 17:08:08
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-29 09:27:04
-->
<!-- Chart组件 -->
<template>
  <div ref="chartRef" :style="{ width: chartWidth, height: chartHeight }"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: 'EChart',
  props: {
    // 图标配置项
    options: {
      type: Function,
      required: true
    },
    // 宽
    chartWidth: {
      type: String,
      default: '100%'
    },
    // 高
    chartHeight: {
      type: String,
      default: '100%'
    }
  },
  data() {
    return {
      chartInstance: null,
      resizeTimer: null
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.initChart();
      window.addEventListener('resize', this.handleResize);
    });
  },
  beforeDestroy() {
    if (this.chartInstance) {
      this.chartInstance.dispose();
    }
    window.removeEventListener('resize', this.handleResize);
  },
  watch: {
    options: {
      handler(newVal) {
        this.updateChart();
      },
      deep: true
    }
  },
  methods: {
    initChart() {
      this.chartInstance = echarts.init(this.$refs.chartRef);
      this.chartInstance.setOption(this.options());
    },
    updateChart() {
      if (this.chartInstance) {
        this.chartInstance.setOption(this.options());
      }
    },
    handleResize() {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => {
        if (this.chartInstance) {
          this.chartInstance.resize();
          this.updateChart();
        }
      }, 100);
    }
  }
};
</script>

<style scoped></style>