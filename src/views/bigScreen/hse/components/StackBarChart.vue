<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "StackBarChart",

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
    };
  },

  watch: {
    data: {
      handler: function (newVal, oldVal) {
        this.$nextTick(() => {
          if (newVal && newVal.length) {
            this.initChart();
          } else {
            this.innerNoData();
          }
        });
      },
      immediate: true,
      deep: true,
    },
  },

  mounted() {},

  beforeDestroy() {
    this.destroyChart();
    window.removeEventListener("resize", this.handleResize);
  },

  methods: {
    innerNoData() {
      this.destroyChart();
      const chart = this.$refs.chartRef;
      chart.innerHTML = "<div class='no-data'>暂无数据</div>";
    },
    initChart() {
      const chart = this.$refs.chartRef;
      if (!chart) return;
      // 如果图表实例已存在，直接更新数据
      if (!this.chart) {
        // 初始化图表实例
        this.chart = echarts.init(chart);
        // 监听点击事件
        this.chart.on("click", (params) => {
          this.$emit("click", params);
        });
        window.addEventListener("resize", this.handleResize);
      }

      // 初始更新图表
      this.updateChart();
    },

    updateChart() {
      const COLORS = ["#4a98f7", "#ffd33d", "#ff6b57", "#ff4d4f"];

      const option = {
        tooltip: { trigger: "axis" },
        legend: {
          data: this.data.map((item) => item.name),
          textStyle: { color: "#fff", fontSize: 10 },
          bottom: 0,
          itemWidth: 13,
          itemHeight: 6,
          // itemGap: 80,
        },
        grid: { left: "8%", right: "5%", top: "10%", bottom: "25%" },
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
        series: this.data.map((item, index) => ({
          ...item,
          barWidth: 50, // 设置柱体宽度
          itemStyle: { color: COLORS[index] }, // 显式指定颜色
        })),
        color: COLORS,
      };

      this.chart.setOption(option);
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
