<template>
  <div class="basic-info">
    <div class="basic-top">
      <!-- <StatColumn :data="statData" class="indicator" /> -->
      <!-- <div class="pie-wrap"> -->
      <Chart :options="pieOptions" ref="pieChart" />
      <!-- </div> -->
    </div>
    <div class="bar-wrap">
      <Chart :options="barOptions" ref="barChart" @click="handleClick" />
    </div>
  </div>
</template>

<script>
import Chart from "../../components/CustomChart.vue";
import StatColumn from "./StatColumn.vue";
import { getDeviceLevelRatio, getEquipBasicInfo } from "@/api/modules/equip";
/**
 * 合并多个数组，相同 name 的 count 相加
 * @param  {...Array} arrays - 传入 N 个数组
 * @returns {Array} 合并后的新数组
 */
function mergeMultiArrays(...arrays) {
  const map = {};

  // 遍历所有数组
  arrays.forEach((arr) => {
    arr.forEach((item) => {
      if (map[item.name]) {
        // 已存在 → count 相加
        map[item.name].count += item.count;
      } else {
        // 不存在 → 新增
        map[item.name] = { ...item };
      }
    });
  });

  // 转成数组返回
  return Object.values(map);
}

export default {
  components: {
    Chart,
    StatColumn,
  },
  props: {},
  data() {
    return {
      pieData: [],
      barData: [
        // { name: "电器", value: 0 },
        // { name: "仪表", value: 0 },
        // { name: "动设备", value: 0 },
      ],
      statData: [
        { label: "设备完好率", value: "100", unit: "%" },
        { label: "上月", value: "100", unit: "%" },
        { label: "当月", value: "100", unit: "%" },
      ],
    };
  },
  mounted() {
    this.getDeviceLevel();
  },

  methods: {
    async getDeviceLevel() {
      this.$emit("loading", true);
      try {
        const res = await getDeviceLevelRatio();
        this.pieData = [
          { value: +res.data.ACount, name: "A类" },
          { value: +res.data.BCount, name: "B类" },
          { value: +res.data.CCount, name: "C类" },
        ];
        this.$refs.pieChart?.refresh();
        const a = res.data.ADalei;
        const b = res.data.BDalei;
        const c = res.data.CDalei;
        this.barData = mergeMultiArrays(a, b, c).map((item) => ({
          ...item,
          value: item.count,
        }));
        this.$refs.barChart?.refresh();
      } finally {
        this.$emit("loading", false);
      }
    },
    handleClick(params) {
      location.href = `/open/bee?url=%2Fcsafety-device%2Fshebeitaizhang&title=设备台账维护&type=${params.name}`;
    },
    pieOptions() {
      const total = this.pieData.reduce((acc, cur) => acc + cur.value, 0);
      const colors = ["#0091FF", "#23d0b3", "#dca550"];
      return {
        graphic: [
          {
            type: "text",
            left: "center",
            top: "38%",
            style: {
              text: `设备总数`,
              textAlign: "center",
              textVerticalAlign: "middle",
              fill: "#fff",
              fontSize: this.$cw(12),
            },
          },
          {
            type: "text",
            left: "center",
            top: "52%",
            style: {
              text: `${total}`,
              fontSize: this.$cw(24),
              fill: "#1994E0",
              textAlign: "center",
              fontWeight: "bold",
            },
          },
        ],
        tooltip: { trigger: "item", formatter: "{b}: {c}台 ({d}%)" },
        legend: {
          orient: "vertical",
          right: "5%",
          top: "center",
          textStyle: { color: "#3FC2FF", fontSize: this.$cw(11) },
          itemWidth: this.$cw(8),
          itemHeight: this.$cw(8),
        },
        series: [
          {
            type: "pie",
            radius: ["55%", "85%"],
            label: { show: false },
            data: this.pieData,
          },
        ],
        color: colors,
      };
    },
    barOptions() {
      const colors = ["#0074FF", "#15D4BE", "#EAC169", "#00DDFF"];
      return {
        grid: { top: 20, bottom: 5, left: 0, right: 10, containLabel: true },
        tooltip: { trigger: "axis" },
        xAxis: {
          type: "category",
          axisLabel: { color: "#ccc", fontSize: this.$cw(10), interval: 0 },
          axisLine: { lineStyle: { color: "#06548C" } },
          data: this.barData.map((item) => item?.name || ""),
        },
        yAxis: {
          type: "value",
          axisLabel: { color: "#ccc", fontSize: this.$cw(10) },
          splitLine: {
            show: true, // 确保分割线显示
            lineStyle: {
              color: "#06548C", // 设置分割线颜色
            },
          },
        },
        series: [
          {
            type: "bar",
            barWidth: this.$cw(20),
            data: this.barData.map((item) => item?.value || 0),
            itemStyle: {
              color: (params) => colors[params.dataIndex],
            },
          },
        ],
      };
    },
    lineOptions() {
      return {
        grid: { top: 20, bottom: 10, left: 30, right: 30, containLabel: true },
        tooltip: {
          trigger: "axis",
          formatter: function (params) {
            const data = params[0];
            return `${data.name}<br/>故障数: ${data.value}`;
          },
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          axisLabel: { color: "#ccc", fontSize: this.$cw(10) },
          axisLine: { lineStyle: { color: "#133B83" } },
          data: this.xLineData,
        },
        yAxis: {
          type: "value",
          axisLabel: { color: "#ccc", fontSize: this.$cw(10) },
          axisLine: { show: true, lineStyle: { color: "#133B83" } },
          splitLine: {
            show: true,
            lineStyle: {
              type: "dashed", // 设置为虚线
              color: "#ccc", // 可选：设置分割线颜色
              width: this.$cw(1), // 可选：设置分割线宽度
            },
          },
        },
        series: [
          {
            data: this.yLineData,
            type: "line",
            smooth: true,
            symbolSize: this.$cw(4),
            lineStyle: { width: this.$cw(2), color: "#ff6b6b" },
            itemStyle: {
              color: "#ff6b6b", // 点的颜色
              shadowBlur: 3, // 光晕大小
              shadowColor: "#ffffff", // 光晕颜色
              shadowOffsetX: 0, // 水平偏移
              shadowOffsetY: 0, // 垂直偏移
            },
          },
        ],
      };
    },
  },
};
</script>

<style lang="scss" scoped>
.basic-info {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  // padding: ch(10) cw(10);
}

.basic-top {
  height: 45%;
  // display: flex;
  // justify-content: space-between;
  // gap: cw(20);
}

.indicator {
  width: 15%;
  // display: flex;
  // flex-direction: column;
  // align-items: center;
}
.pie-wrap {
  width: 100%;
  height: 100%;
}

.bar-wrap {
  flex: 1;
  min-height: 0;
}
</style>
