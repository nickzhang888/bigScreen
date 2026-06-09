<template>
  <div class="care-manage">
    <div class="top-section">
      <div class="care-left">
        <div class="care-stat" @click="handleClick('一级')">
          <div class="care-value blue">{{ firstLevel }}</div>
          <div class="care-label">一级维保</div>
        </div>
        <div class="care-stat" @click="handleClick('二级')">
          <div class="care-value green">{{ secondLevel }}</div>
          <div class="care-label">二级维保</div>
        </div>
      </div>
      <div class="gauge-wrap">
        <Chart :options="gaugeOptions" ref="gaugeChart" />
      </div>
      <div class="care-stat" @click="handleClick('专业')">
        <div class="care-value orange">{{ professionalLevel }}</div>
        <div class="care-label">专业维保</div>
      </div>
    </div>
    <div class="table-wrap">
      <AutoScrollTable
        :columns="columns"
        :data-source="tableData"
        :speed="50"
        :show-header="true"
      />
    </div>
  </div>
</template>

<script>
import Chart from "../../components/CustomChart.vue";
import AutoScrollTable from "../../components/AutoScrollTable.vue";
import { getMaintenanceManage } from "@/api/modules/equip";
export default {
  components: {
    Chart,
    AutoScrollTable,
  },
  props: {
    selectedType: {
      type: String,
      default: "",
    },
  },
  watch: {
    selectedType: {
      handler(newVal, oldVal) {
        this.getCare();
      },
      immediate: true,
    },
  },
  data() {
    return {
      firstLevel: 0,
      secondLevel: 0,
      professionalLevel: 0,
      columns: [
        { title: "月份", dataIndex: "month" },
        { title: "一级", dataIndex: "一级" },
        { title: "二级", dataIndex: "二级" },
        { title: "专业", dataIndex: "专项" },
        { title: "其它", dataIndex: "其他" },
      ],
      maintenanceRate: 0,
      tableData: [],
    };
  },
  methods: {
    handleClick(type) {
      let url = "";
      switch (type) {
        case "一级":
          url =
            "/space-zhonghuazhoushan/app/!/workflow/yijiweibaozhixing?title=一级维保执行";
          break;
        case "二级":
          url =
            "/space-zhonghuazhoushan/app/!/workflow/erjiweibaozhixing?title=二级维保执行";
          break;
        case "专业":
          url =
            "/space-zhonghuazhoushan/app/!/workflow/zhuanxiangjianchazhi?title=专项检查执行";
          break;
      }
      location.href = url;
    },
    async getCare() {
      this.$emit("loading", true);
      try {
        const res = await getMaintenanceManage({
          deviceType: this.selectedType,
        });
        if (res.code == 200) {
          const categories = res.data?.categories || [];
          this.firstLevel =
            categories.find((item) => item.name.includes("一级"))?.total || 0;
          this.secondLevel =
            categories.find((item) => item.name.includes("二级"))?.total || 0;
          this.professionalLevel =
            categories.find((item) => item.name.includes("专项"))?.total || 0;
          // 维保率
          this.maintenanceRate = Number(res.data?.maintenanceRate || 0).toFixed(
            1
          );
          this.$refs.gaugeChart.refresh();
          this.tableData = res.data?.monthlyLedger || [];
        }
      } finally {
        this.$emit("loading", false);
      }
    },
    gaugeOptions() {
      return {
        series: [
          {
            type: "gauge",
            // startAngle: 250,
            // endAngle: -20,
            radius: "100%",
            center: ["50%", "55%"],
            min: 0,
            max: 100,
            splitNumber: 10,
            axisLine: {
              lineStyle: {
                width: this.$cw(12),
                color: [
                  [this.maintenanceRate / 100, "#00BAAD"],
                  [1, "#0C274E"],
                ],
              },
            },
            axisTick: { show: false },
            splitLine: {
              length: 3,
              distance: 0,
              lineStyle: {
                width: this.$cw(1),
                color: "#fff",
              },
            },
            axisLabel: {
              distance: this.$cw(15),
              color: "#fff",
              fontSize: this.$cw(10),
            },
            //指针
            pointer: {
              show: true,
              length: "70%",
              width: this.$cw(3),
              itemStyle: {
                color: "#00BAAD", // 指针颜色
              },
            },
            //描点
            anchor: {
              show: true,
              showAbove: true,
              size: this.$cw(8),
              color: "#00BAAD",
              itemStyle: {
                borderWidth: this.$cw(5),
                borderColor: "#00BAAD", // 边框颜色
                color: "#00BAAD", // 填充颜色
              },
            },
            //显示的文字
            title: {
              offsetCenter: [-6, "85%"],
              fontSize: this.$cw(10),
              color: "#fff",
            },
            //数值
            detail: {
              offsetCenter: [-6, "60%"],
              rich: {
                number: {
                  fontSize: this.$cw(18),
                  fontWeight: 700,
                  color: "#fff",
                },
                percent: {
                  fontSize: this.$cw(12),
                  color: "#fff",
                },
              },
              formatter: "{number|{value}}{percent|%}",
            },
            data: [{ value: this.maintenanceRate, name: "设备维保率" }],
          },
        ],
      };
    },
  },
};
</script>

<style lang="scss" scoped>
.care-manage {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.top-section {
  display: flex;
  justify-content: space-between;
  gap: cw(10);
  height: 45%;
  padding-bottom: ch(10);
  .care-left {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: ch(10);
  }
}

.gauge-wrap {
  // flex: 1;
  // min-width: 0;
  width: 50%;
  height: 100%;
}

.care-stat {
  height: ch(70);
  width: cw(90);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: ch(2);
  background: #051f42;
  border-radius: cw(6);
  cursor: pointer;
  .care-value {
    font-size: font-cw(20);
    font-weight: 700;
  }
  .blue {
    color: #0091ff;
  }
  .orange {
    color: #ff8d1a;
  }
  .green {
    color: #00d188;
  }
  .care-label {
    font-size: font-cw(12);
    color: #fff;
  }
}

.table-wrap {
  flex: 1;
  min-height: 0;
  // overflow: hidden;
}

.custom-table {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  font-size: font-cw(12);
  .table-header {
    display: flex;
    background: #073b81;
    font-weight: bold;
    > span {
      flex: 1;
      padding: ch(5) 0;
      text-align: center;
    }
  }
  .table-body {
    flex: 1;
    overflow: hidden;
  }
  .table-row {
    display: flex;
    border-bottom: 1px solid rgba(19, 59, 131, 0.5);
    > span {
      flex: 1;
      padding: ch(4) 0;
      text-align: center;
    }
  }
}
</style>
