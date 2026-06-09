<template>
  <div class="wrapper">
    <Chart :options="chartOptions" ref="chart" @click="handleClick" />
  </div>
</template>

<script>
import Chart from "../../components/CustomChart.vue";
import { getHazardRectification } from "@/api/modules/equip";

export default {
  components: { Chart },
  mounted() {
    // this.getHazard();
  },
  props: {
    selectedYear: {
      type: Number,
      default: new Date().getFullYear(),
    },
  },
  watch: {
    selectedYear: {
      handler(newVal, oldVal) {
        this.getHazard();
      },
      immediate: true,
    },
  },
  data() {
    return {
      chartData: [],
    };
  },
  methods: {
    handleClick(params) {
      location.href = `/space-zhonghuazhoushan/app/!/information/yinhuantaizhang?title=隐患台账`;
    },
    async getHazard() {
      this.$emit("loading", true);
      try {
        const res = await getHazardRectification({
          year: this.selectedYear,
        });
        if (res.code == 200) {
          this.chartData = res.data?.monthlyData || [];
          this.$refs.chart.refresh();
        }
      } finally {
        this.$emit("loading", false);
      }
    },
    chartOptions() {
      return {
        grid: { top: 30, bottom: 10, left: 0, right: 0, containLabel: true },
        tooltip: { trigger: "axis" },
        xAxis: {
          type: "category",
          axisLabel: { color: "#ccc", fontSize: this.$cw(10) },
          axisLine: { lineStyle: { color: "#133B83" } },
          data: this.chartData.map((item) => item.month + "月"),
        },
        yAxis: {
          type: "value",
          axisLabel: { color: "#ccc", fontSize: this.$cw(10) },
          axisLine: { show: true, lineStyle: { color: "#133B83" } },
          splitLine: { show: false },
        },
        series: [
          {
            name: "整改数",
            type: "bar",
            stack: "total",
            barWidth: this.$cw(15),
            data: this.chartData.map((item) => item.count),
            itemStyle: { color: "#1994E0" },
          },
        ],
      };
    },
  },
};
</script>

<style lang="scss" scoped>
.wrapper {
  width: 100%;
  height: 100%;
}
</style>
