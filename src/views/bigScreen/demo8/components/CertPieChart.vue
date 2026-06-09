<template>
  <div ref="chartRef" class="chart-container"></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "CertPieChart",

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
    },
    initChart() {
      if (!this.$refs.chartRef) return;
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
      // 自动计算总人数
      const total = this.data.reduce((sum, item) => sum + (item.value || 0), 0);

      const colors = [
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
        legend: {
          orient: "vertical",
          right: 0,
          top: "center",
          icon: "circle",
          itemWidth: 8,
          itemHeight: 8,
          textStyle: { color: "#fff", fontSize: 12 },
          data: this.data.map((item) => item.name),
        },
        // ========== 中间总人数文字 ==========
        graphic: [
          {
            type: "text",
            left: "31%",
            top: "55%",
            style: {
              text: "总人数",
              textAlign: "center",
              fill: "rgba(255,255,255,0.65)",
              fontSize: 14,
            },
          },
          {
            type: "text",
            left: "32%",
            top: "40%",
            style: {
              text: total,
              textAlign: "center",
              fill: "#ffffff",
              fontSize: 26,
              fontWeight: "bold",
            },
          },
        ],
        series: [
          {
            type: "pie",
            radius: ["50%", "80%"],
            center: ["35%", "50%"],
            label: {
              show: true,
              formatter: "{d}%",
              color: "#fff",
              fontSize: 10,
            },
            labelLine: {
              show: true,
              length: 10,
              length2: 15,
            },
            data: this.data,
          },
        ],
        color: colors,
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
