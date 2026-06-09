<template>
  <div
    ref="chartRef"
    :style="{ width: chartWidth, height: chartHeight }"
    class="custom-chart"
  ></div>
</template>

<script>
import * as echarts from "echarts";

export default {
  name: "CustomChart",
  props: {
    // 图表配置项（支持对象/函数）
    options: {
      type: [Object, Function],
      required: true,
    },
    // 宽度
    chartWidth: {
      type: String,
      default: "100%",
    },
    // 高度
    chartHeight: {
      type: String,
      default: "100%",
    },
    // 主题
    theme: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      chartInstance: null,
      resizeTimer: null,
    };
  },
  mounted() {
    this.$nextTick(() => {
      this.initChart();
      this.updateChart();
    });

    // 只在这里绑定一次 resize
    window.addEventListener("resize", this.handleResize);
  },
  beforeDestroy() {
    // 清理定时器
    if (this.resizeTimer) clearTimeout(this.resizeTimer);

    // 销毁实例
    this.destroyChart();

    //  只在这里移除一次 resize
    window.removeEventListener("resize", this.handleResize);
  },
  watch: {
    // 监听 loading 显示/隐藏
    loading(val) {
      if (!this.chartInstance) return;
      if (val) {
        this.chartInstance.showLoading({
          text: "加载中...",
          color: "#409eff",
          textColor: "#666",
          maskColor: "rgba(255, 255, 255, 0.8)",
        });
      } else {
        this.chartInstance.hideLoading();
      }
    },
    options: {
      handler() {
        this.updateChart();
      },
      deep: true,
    },
  },
  methods: {
    initChart() {
      const el = this.$refs.chartRef;
      // 防止重复创建实例
      if (!el || this.chartInstance) return;

      // 初始化图表
      this.chartInstance = echarts.init(el, this.theme);
      // 点击事件
      this.chartInstance.on("click", (params) => this.$emit("click", params));
    },

    updateChart() {
      const el = this.$refs.chartRef;
      if (!el) return;

      if (!this.chartInstance) {
        this.initChart();
      }

      const option =
        typeof this.options === "function" ? this.options() : this.options;
      this.chartInstance.setOption(option, true);
      // 数据更新后自动隐藏 loading
      this.chartInstance.hideLoading();
    },

    // resize 防抖
    handleResize() {
      if (!this.chartInstance) return;
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => {
        this.chartInstance.resize();
      }, 150);
    },

    // 手动刷新
    refresh() {
      this.updateChart();
    },

    // 获取实例
    getInstance() {
      return this.chartInstance;
    },

    // 销毁
    destroyChart() {
      if (this.chartInstance) {
        this.chartInstance.dispose();
        this.chartInstance = null;
      }
    },

    // 空数据
    innerNoData() {
      this.destroyChart();
      const el = this.$refs.chartRef;
      if (el) {
        el.innerHTML = "暂无数据";
        el.className = "no-data";
      }
    },
  },
};
</script>

<style scoped lang="scss">
.custom-chart {
  width: 100%;
  height: 100%;
}
.no-data {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: font-cw(14);
  color: #fff;
}
</style>