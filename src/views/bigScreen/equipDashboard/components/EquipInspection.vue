<template>
  <div class="inspection">
    <div class="top-section">
      <div class="donut-wrap">
        <Chart ref="donutChart" :options="donutOptions" />
      </div>
      <div class="stats">
        <StatItem :data="stats" />
      </div>
    </div>
    <div class="line-wrap">
      <Chart ref="lineChart" :options="lineOptions" />
    </div>
  </div>
</template>

<script>
import { getInspectionTaskDetails } from "@/api/modules/equip";
import Chart from "../../components/CustomChart.vue";
import StatItem from "../../components/StatItem.vue";
import * as echarts from "echarts";
import { formateData } from "@/utils/format";

export default {
  components: {
    Chart,
    StatItem,
  },
  mounted() {
    this.getInspectionTaskDetails();
  },
  data() {
    return {
      stats: [
        {
          value: 0,
          label: "已完成检测",
          color: "#00d188",
          key: "completed",
        },
        {
          value: 0,
          label: "检测完成率",
          unit: "%",
          color: "#00bfff",
          key: "completionRate",
        },
        {
          value: 0,
          label: "待检测项目",
          color: "#00bfff",
          key: "unfinished",
        },
      ],
      pieData: [],
      lineData: [],
    };
  },
  methods: {
    async getInspectionTaskDetails() {
      this.$emit("loading", true);
      try {
        const res = await getInspectionTaskDetails();
        if (res.code == 200) {
          const obj = {
            completed: res.data.completed,
            completionRate: res.data.completionRate,
            unfinished: res.data.unfinished,
          };
          this.stats = formateData(this.stats, obj);
          this.pieData = [
            {
              value: res.data.total,
              // name: "已完成检测",
            },
          ];
          this.$refs.donutChart.refresh();
          this.lineData = res.data.monthlyRate;
          this.$refs.lineChart.refresh();
        }
      } finally {
        this.$emit("loading", false);
      }
    },
    donutOptions() {
      const colors = ["#2E32D4"];
      const total = this.pieData.reduce((acc, cur) => acc + cur.value, 0);
      return {
        graphic: [
          {
            type: "text",
            left: "center",
            top: "35%",
            style: {
              text: "检测任务总数",
              fontSize: this.$cw(12),
              fill: "#ccc",
              textAlign: "center",
            },
          },
          {
            type: "text",
            left: "center",
            top: "50%",
            style: {
              text: total,
              fontSize: this.$cw(20),
              fill: "#fff",
              fontWeight: 700,
              textAlign: "center",
            },
          },
        ],
        series: [
          {
            type: "pie",
            radius: ["55%", "75%"],
            label: { show: false },
            data: this.pieData,
          },
        ],
        color: colors,
      };
    },
    lineOptions() {
      return {
        grid: { top: 10, bottom: 30, left: 10, right: 10, containLabel: true },
        tooltip: { trigger: "axis" },
        legend: {
          data: ["完成率", "按时完成率"],
          textStyle: { color: "#ccc", fontSize: this.$cw(11) },
          itemWidth: this.$cw(12),
          itemHeight: this.$cw(8),
          bottom: 0, // 移到下方
          icon: "rect", // 设置为矩形
        },
        xAxis: {
          type: "category",
          axisLabel: { color: "#ccc", fontSize: this.$cw(10) },
          axisLine: { lineStyle: { color: "#133B83" } },
          data: this.lineData.map((item) => item?.month + "月" || ""),
        },
        yAxis: {
          type: "value",
          max: 100,
          axisLabel: {
            color: "#ccc",
            fontSize: this.$cw(10),
            formatter: "{value}",
          },
          axisLine: { show: true, lineStyle: { color: "#133B83" } },
          splitLine: { show: false },
        },
        series: [
          {
            name: "完成率",
            type: "line",
            smooth: true,
            symbol: "circle",
            symbolSize: this.$cw(4),
            lineStyle: { width: this.$cw(2), color: "#00bfff" },
            itemStyle: { color: "#00bfff" },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: "rgba(0,191,255,0.3)" },
                { offset: 1, color: "rgba(0,191,255,0.02)" },
              ]),
            },
            data: this.lineData.map((item) => item?.completionRate || 0),
          },
          // {
          //   name: "按时完成率",
          //   type: "line",
          //   smooth: true,
          //   symbol: "circle",
          //   symbolSize: this.$cw(4),
          //   lineStyle: { width: this.$cw(2), color: "#00BAAD" },
          //   itemStyle: { color: "#00BAAD" },
          //   data: this.lineData.map((item) => item?.onTimeCompletionRate || 0),
          // },
        ],
      };
    },
  },
};
</script>

<style lang="scss" scoped>
.inspection {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.top-section {
  display: flex;
  gap: cw(10);
  height: 45%;
}

.donut-wrap {
  width: 40%;
  height: 100%;
}

.stats {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ch(8);
}

.stat-item {
  .stat-value {
    font-size: font-cw(18);
    font-weight: 700;
    color: #fff;
    &.accent {
      color: #dca550;
    }
  }
  .stat-label {
    font-size: font-cw(11);
    color: #3fc2ff;
  }
  .unit {
    font-size: font-cw(12);
    color: #3fc2ff;
  }
}

.line-wrap {
  flex: 1;
  min-height: 0;
}
</style>
