<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "BarChart",

  props: {
    data: {
      type: Array,
      default: () => [],
    },
    xData: {
      type: Array,
      default: () => [],
    },
  },

  data() {
    return {
      chart: null,
      isRendering: false, // 防重复渲染锁
    };
  },

  watch: {
    // 统一监听所有需要更新的数据源
    chartDataConfig: {
      handler() {
        this.debounceRender();
      },
      deep: true,
      immediate: true,
    },
  },

  computed: {
    chartDataConfig() {
      return {
        data: this.data,
        xData: this.xData,
      };
    },
  },

  mounted() {},

  beforeDestroy() {
    this.destroyChart();
    window.removeEventListener("resize", this.handleResize);
  },

  methods: {
    // 上锁：防止重复渲染
    debounceRender() {
      if (this.isRendering) return;
      this.isRendering = true;

      this.$nextTick(() => {
        this.renderChart();
        this.isRendering = false;
      });
    },

    // 统一渲染入口
    renderChart() {
      const el = this.$refs.chartRef;
      if (!el) return;

      // 无数据
      if (!this.data || this.data.length === 0) {
        this.innerNoData();
        return;
      }

      // 恢复容器
      el.className = "chart-container";

      // 单例模式：只创建一次
      if (!this.chart) {
        this.chart = echarts.init(el);
        window.addEventListener("resize", this.handleResize);
        this.chart.on("click", (params) => this.$emit("click", params));
      }

      // 更新图表
      this.updateChart();
    },

    updateChart() {
      if (!this.chart) return;
      const colors = ["#00ffd1", "#2a6f97"];
      const option = {
        tooltip: { trigger: "axis" },
        legend: {
          data: this.data.map((item) => item.name),
          textStyle: { color: "#aaa" },
          top: "5%",
          right: "5%",
          itemWidth: 5,
          itemHeight: 10,
        },
        grid: { left: "8%", right: "5%", top: "20%", bottom: "15%" },
        xAxis: {
          type: "category",
          data: this.xData,
          axisLine: { lineStyle: { color: "#337ab7" } },
          axisLabel: { color: "#aaa", fontSize: 10 },
        },
        yAxis: {
          type: "value",
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: { lineStyle: { color: "rgba(51,122,183,0.3)" } },
          axisLabel: { color: "#aaa", fontSize: 10 },
        },
        series: this.data,
        color: colors,
      };
      this.chart.setOption(option, true);
    },

    innerNoData() {
      this.destroyChart();
      const el = this.$refs.chartRef;
      el.innerHTML = "暂无数据";
      el.className = "no-data";
    },

    handleResize() {
      this.chart?.resize();
    },

    destroyChart() {
      if (this.chart) {
        this.chart.dispose();
        this.chart = null;
      }
    },
  },
};
</script>

<style scoped lang="scss">
.chart-container {
  width: 100%;
  height: 100%;
}
</style>