<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script>
import * as echarts from "echarts";
import { CHART_CONFIG, THEME_CONFIG } from "@/config";

export default {
  name: "InspectPieChart",

  props: {
    data: {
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
      // this.chart = null;
    },
    initChart() {
      const chart = this.$refs.chartRef;
      if (!chart) return;

      // 如果图表实例已存在，直接更新数据
      if (!this.chart) {
        this.chart = echarts.init(this.$refs.chartRef);

        window.addEventListener("resize", this.handleResize);
        // 监听点击事件
        this.chart.on("click", (params) => {
          this.$emit("click", params);
        });
      }
      // 初始更新图表
      this.updateChart();
    },

    updateChart() {
      //   if (!this.chart || !this.data.length) return;
      const COLORS = [
        "#2D6DED",
        "#00D188",
        "#F2D226",
        "#2C349E",
        "#FF4AC6",
        "#5C8FF9",
        "#FF7070",
        "#00FFC8",
        "#731A73",
        "#C74546",
        "#1D7B8A",
      ];
      const option = {
        tooltip: { trigger: "item" },
        series: [
          {
            type: "pie",
            radius: ["40%", "70%"],
            avoidLabelOverlap: false,
            label: {
              show: true,
              position: "outside",
              color: "#fff",
              fontSize: 10,
              formatter: "{b} \n {c}",
              lineHeight: 20, // 增加行高
              margin: 10, // 增加外边距
            },
            data: this.data,
            color: COLORS,
          },
        ],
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
