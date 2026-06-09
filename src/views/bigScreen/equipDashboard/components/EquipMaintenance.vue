<template>
  <div class="maintenance">
    <div class="top-section">
      <div class="donut-wrap">
        <div class="bar-title">当月检维修完成率</div>
        <Chart :options="pieOptions" ref="pieChart" />
      </div>
      <div class="class-table">
        <div class="table-header">
          <span class="title">当月实际完成/计划完成</span>
        </div>
        <div class="table-content">
          <div class="table-row" v-for="(item, i) in classData" :key="i">
            <div class="rect" :style="{ background: colors[i] }"></div>
            <div class="row-name">{{ item.name }}</div>
            <div class="divider"></div>
            <div class="count">
              <span class="complete">{{ item.completed }}</span
              >/
              <span class="total">{{ item.total }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="line-title">设备故障数量</div>
    <div class="line-wrap">
      <Chart :options="lineOptions" ref="lineChart" @click="handleClick" />
    </div>
  </div>
</template>

<script>
import Chart from "../../components/CustomChart.vue";
import { getMonthlyRepairOrders } from "@/api/modules/equip";

export default {
  components: { Chart },
  data() {
    return {
      colors: ["#0074FF", "#15D4BE", "#EAC169", "#DE7386", "#602BE5"],
      classData: [],
      pieData: [],
      completionRate: "",
      xLineData: [],
      yLineData: [],
    };
  },
  mounted() {
    this.getRepair();
  },
  methods: {
    handleClick(params) {
      console.log(params);
      //维修工单
      location.href = `/app/!/workflow/jianweixiugongdanxin?title=检维修工单&labelId=713866717364981761`;
    },
    async getRepair() {
      this.$emit("loading", true);
      try {
        const res = await getMonthlyRepairOrders();
        this.classData = res.data.categories;
        // 饼图数据
        const completed = res.data.completed;
        const total = res.data.total;
        const uncompleted = total - completed;
        this.completionRate = res.data.completionRate;
        this.pieData = [
          {
            value: completed,
            itemStyle: {
              color: {
                type: "linear",
                x: 0,
                y: 0,
                x2: 1,
                y2: 1,
                colorStops: [
                  { offset: 0, color: "#00BFFF" },
                  { offset: 1, color: "#15D4BE" },
                ],
              },
            },
          },
          {
            value: uncompleted,
            itemStyle: {
              color: "#273540",
            },
          },
        ];
        this.$refs.pieChart.refresh();
        // 线图数据
        const faultDaily = res.data.faultDaily;
        this.xLineData = faultDaily.map((item) => item.date);
        this.yLineData = faultDaily.map((item) => item.count);
        this.$refs.lineChart.refresh();
      } finally {
        this.$emit("loading", false);
      }
    },
    pieOptions() {
      return {
        graphic: [
          {
            type: "group",
            left: "center",
            top: "center",
            children: [
              {
                type: "text",
                style: {
                  text: this.completionRate || 0,
                  fontSize: this.$cw(18),
                  fill: "#00BFFF",
                  fontWeight: 700,
                  textAlign: "center",
                  textVerticalAlign: "middle",
                },
              },
              {
                type: "text",
                left: this.$cw(20),
                style: {
                  text: "%",
                  fontSize: this.$cw(10),
                  fill: "#ffffff",
                  fontWeight: 400,
                  textAlign: "left",
                  textVerticalAlign: "middle",
                },
              },
            ],
          },
        ],
        series: [
          {
            type: "pie",
            radius: ["55%", "75%"],
            label: { show: false },
            data: this.pieData,
            itemStyle: {
              borderColor: "transparent",
              borderWidth: 2,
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
              width: 1, // 可选：设置分割线宽度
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
.maintenance {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  // overflow: hidden;
}

.top-section {
  display: flex;
  gap: cw(10);
  height: ch(140);
}

.donut-wrap {
  width: 45%;
  height: 100%;
  .bar-title {
    font-size: font-cw(12);
    color: #fff;
    font-weight: bold;
    text-align: center;
  }
}
.line-title {
  font-size: font-cw(12);
  color: #fff;
  font-weight: bold;
  margin-top: ch(10);
}

.class-table {
  flex: 1;
  font-size: font-cw(12);
  .table-header {
    display: flex;
    justify-content: center;
    color: #fff;
    font-weight: bold;
    .title {
      font-size: font-cw(12);
      color: #fff;
      height: ch(20);
      line-height: ch(20);
      text-align: center;
    }
  }
  .table-content {
    height: calc(100% - ch(20));
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    // flex-wrap: nowrap;
  }
  .table-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    // gap: ch(8) cw(10);
    color: #fff;
    margin: ch(2) 0;
    .row-name {
      width: cw(50);
    }
    .divider {
      flex: 1;
      height: ch(1);
      border-top: ch(1) dashed #2f3f5f;
      margin: 0 cw(10); /* 左右间距 */
    }
    .rect {
      width: cw(10);
      height: cw(10);
      border-radius: ch(2);
      margin-right: cw(5);
    }

    .count {
      width: cw(50);
      .complete {
        color: #23d0b3;
      }
      .total {
        color: #ff8d1a;
      }
    }
  }
}

.line-wrap {
  flex: 1;
  min-height: 0;
}
</style>
