<template>
  <div class="hse-dashboard">
    <!-- 头部 -->
    <Header :title="pageTitle" backgroundColor="#02052E">
      <!-- <template #left>
        <div class="header-left">
          <div class="header-left-top">{{ weatherText }}</div>
        </div>
      </template> -->
      <template #right>
        <div class="header-right">
          <LabelItem
            title="在线设备"
            :content="statistics.onlineDevices"
            unit="台"
            direction="horizontal"
            number-color="linear-gradient(180deg, #00c3ff 0%, #1890ff 100%)"
          />
          <LabelItem
            title="告警数量"
            :content="statistics.alertCount"
            unit="条"
            direction="horizontal"
            number-color="linear-gradient(180deg, #ff4d4f 0%, #f5222d 100%)"
          />
        </div>
      </template>
    </Header>

    <!-- 主内容区 -->
    <main class="main-container">
      <!-- 左侧列 -->
      <div class="left-col">
        <!-- 特殊作业汇总统计 -->
        <Card
          title="特殊作业汇总统计"
          variant="new"
          class="zuoye-card"
          @click="handleClick('zuoyexuketaizhang')"
        >
          <div class="zuoye-col">
            <div
              v-for="stat in specialJobList"
              :key="stat.name"
              class="stat-item"
            >
              <div class="stat-content">
                <img :src="getIcon(stat.icon)" class="icon-image" />
                <span>{{ stat.name }}</span>
              </div>
              <div class="num">{{ stat.value }}</div>
            </div>
          </div>
        </Card>

        <!-- 重大风险源 -->
        <Card title="重大风险源" variant="new" class="fengxian-card">
          <div class="risk-cards">
            <div
              v-for="item in fengxianList"
              :key="item.name"
              class="risk-card"
              :class="
                ['red', 'green', 'blue'][
                  item.name === '重大风险源'
                    ? 0
                    : item.name === '风险分析对象'
                    ? 1
                    : 2
                ]
              "
            >
              <div class="circle">{{ item.value }}</div>
              <div class="label">{{ item.name }}</div>
            </div>
          </div>
        </Card>

        <!-- 部门巡检记录汇总 -->
        <Card title="部门巡检记录汇总" variant="new" class="table-card">
          <AutoScrollTable
            :columns="tableColumns"
            :data-source="tableData"
            :speed="50"
            :show-header="true"
            @row-click="handleTableRowClick"
          >
            <template
              v-for="item in slotConfig"
              :slot="item.name"
              slot-scope="{ value }"
            >
              <span :class="item.class" :key="item.name">
                {{ value }}{{ item.suffix || "" }}
              </span>
            </template>
          </AutoScrollTable>
        </Card>
      </div>

      <!-- 中间列 -->
      <div class="mid-col">
        <!-- 隐患管理 -->
        <div class="mid-top">
          <Card
            title="隐患管理"
            variant="new"
            class="mid-left"
            @click="handleClick('yinhuantaizhang')"
          >
            <StatItem :data="riskList" />
            <StackBarChart :data="riskData" :xData="xRisk" class="risk-chart" />
          </Card>
          <!-- 证书到期统计 -->
          <Card
            title="证书到期统计"
            variant="new"
            class="mid-right"
            @click="handleClick('zuoyerenyuanguanli')"
          >
            <StatItem :data="certList" />
            <CertPieChart :data="certData" class="risk-chart" />
          </Card>
        </div>
        <div class="mid-bottom">
          <!-- 变更管理 -->
          <Card variant="new" title="变更管理">
            <template #title>
              <el-select
                v-model="selectedYear"
                placeholder="请选择年份"
                size="small"
                class="dark-select"
                popper-class="dark-select-popper"
                @change="handleYearChange"
              >
                <el-option
                  v-for="year in years"
                  :key="year"
                  :label="year"
                  :value="year"
                />
              </el-select>
            </template>

            <BarChart
              :data="changeData"
              :xData="xChange"
              class="change-chart"
            />
          </Card>

          <!-- 巡检点管理 -->
          <Card variant="new" title="巡检点管理">
            <StatItem :data="inspectList" />
            <InspectPieChart :data="inspectData" class="risk-chart" />
          </Card>
          <!-- 计划类型分布 -->
          <Card variant="new" title="计划类型分布">
            <ProgressStatistic :data="planTypes" />
          </Card>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import Header from "../components/Header.vue";
import LabelItem from "../components/LabelItem.vue";
import Card from "../components/Card.vue";
import StackBarChart from "./components/StackBarChart.vue";
import BarChart from "./components/BarChart.vue";
import CertPieChart from "./components/CertPieChart.vue";
import InspectPieChart from "./components/InspectPieChart.vue";
import StatItem from "./components/StatItem.vue";
import AutoScrollTable from "../components/AutoScrollTable.vue";
import ProgressStatistic from "./components/ProgressStatistic.vue";
import {
  getDangerCount,
  getSpecialJobCount,
  getInspectRecordCount,
  getInspectPoint,
  getPlanType,
  getCertificateExpireStatistics,
  getMajorRiskSourceData,
  getChangeCount,
} from "@/api/modules/hse";

export default {
  name: "HseDashboard",
  components: {
    Header,
    LabelItem,
    Card,
    AutoScrollTable,
    BarChart,
    StackBarChart,
    CertPieChart,
    InspectPieChart,
    StatItem,
    ProgressStatistic,
  },
  data() {
    return {
      slotConfig: [
        { name: "totalCount", class: "record-blue" },
        { name: "completedCount", class: "record-green" },
        { name: "overdueCount", class: "record-yellow" },
        { name: "missedCount", class: "record-gray" },
        { name: "completionRate", class: "record-yellow", suffix: "%" },
      ],
      riskData: [],
      xRisk: [],
      xChange: [],
      changeData: [
        // {
        //   name: "已完成",
        //   type: "bar",
        //   data: [4100, 2000, 3500, 4600],
        // },
        // {
        //   name: "未完成",
        //   type: "bar",
        //   data: [600, 500, 500, 400],
        // },
      ],
      certList: [
        { value: 0, label: "证书总数", color: "#fff", key: "totalCount" },
        {
          value: 0,
          label: "未到期数",
          color: "rgba(36, 153, 247, 1)",
          key: "notExpiredCount",
        },
        {
          value: 0,
          label: "将到期数",
          color: "rgba(255, 195, 0, 1)",
          key: "expiringSoonCount",
        },
        {
          value: 0,
          label: "已到期数",
          color: "rgba(255, 87, 51, 1)",
          key: "expiredCount",
        },
      ],
      certData: [],
      inspectList: [
        { value: 0, label: "巡检点总数", unit: "个", key: "totalCount" },
        { value: 0, label: "已启用数量", unit: "个", key: "enabledCount" },
        { value: 0, label: "整体启用率", unit: "%", key: "enableRate" },
      ],
      inspectData: [],
      riskList: [
        { value: 0, label: "累计隐患总数", unit: "条", key: "totalCount" },
        {
          value: 0,
          label: "整体整改完成率",
          unit: "%",
          key: "rectificationRate",
        },
        {
          value: 0,
          label: "预期隐患数量",
          unit: "条",
          key: "overdueCount",
        },
        { value: 0, label: "本月新增", unit: "条", key: "monthNewCount" },
      ],
      fengxianList: [
        { name: "重大风险源", value: 0, key: "majorRiskSourceCount" },
        { name: "风险分析对象", value: 0, key: "riskAnalysisObjectCount" },
        { name: "风险分析单元", value: 0, key: "riskAnalysisUnitCount" },
      ],
      selectedYear: new Date().getFullYear(),
      pageTitle: "HSE综合监测大屏",
      // 天气信息
      weatherText: "26℃ 多云 (2.8m/s) 东风(NNE)",
      // 统计数据
      statistics: {
        onlineDevices: 128,
        alertCount: 5,
      },
      specialJobList: [
        { icon: "manhole", name: "人孔开启", value: 0, key: "人孔开启" },
        { icon: "ray", name: "射线探伤", value: 0, key: "射线探伤" },
        { icon: "fire", name: "动火作业", value: 0, key: "动火作业" },
        { icon: "confined", name: "受限空间", value: 0, key: "受限空间" },
        { icon: "blind", name: "盲板抽堵", value: 0, key: "盲板抽堵" },
        { icon: "height", name: "高处作业", value: 0, key: "高处作业" },
        { icon: "hoist", name: "吊装作业", value: 0, key: "吊装作业" },
        { icon: "elec", name: "临时用电", value: 0, key: "临时用电" },
        { icon: "earth", name: "动土作业", value: 0, key: "动土作业" },
        { icon: "break", name: "断路作业", value: 0, key: "断路作业" },
      ],
      // 表格列
      tableColumns: [
        { dataIndex: "department", title: "部门" },
        { dataIndex: "totalCount", title: "总数" },
        { dataIndex: "completedCount", title: "已完成" },
        { dataIndex: "overdueCount", title: "超时" },
        { dataIndex: "missedCount", title: "漏检" },
        { dataIndex: "completionRate", title: "完成率" },
      ],
      // 表格数据
      tableData: [],
      planTypes: [
        { name: "日常巡检", value: 0, key: "日常巡检" },
        { name: "日常点检", value: 0, key: "日常点检" },
        { name: "综合性隐患排查", value: 0, key: "综合性隐患排查" },
        { name: "专业性隐患排查", value: 0, key: "专业性隐患排查" },
        { name: "季节性隐患排查", value: 0, key: "季节性隐患排查" },
        {
          name: "重大活动及节假日前隐患排查",
          value: 0,
          key: "重大活动及节假日前隐患排查",
        },
        { name: "事故类比隐患排查", value: 0, key: "事故类比隐患排查" },
      ],
    };
  },
  computed: {
    years() {
      const curYear = new Date().getFullYear();
      return Array.from({ length: 7 }).map((_, i) => curYear - 3 + i);
    },
  },
  mounted() {
    this.initCharts();
  },
  beforeDestroy() {
    this.timer && clearInterval(this.timer);
  },
  methods: {
    /**
     * @description: 改变数据
     * @param {*} data 数据
     * @param {*} obj 对象
     * @return {*}
     */
    formateData(data, obj) {
      const list = data.map((item) => {
        item.value = obj[item.key] || 0;
        return item;
      });
      return list;
    },
    handleYearChange(year) {
      console.info(year);
      this.selectedYear = year;
      this.getChangeManage(year);
    },
    handleClick(item) {
      const prefix = "/space-nantongjiamingangchu/app/!/information/";
      let name = "";
      switch (item) {
        case "zuoyexuketaizhang":
          name = "zuoyexuketaizhang?title=作业许可台账";
          break;
        case "yinhuantaizhang":
          name = "yinhuantaizhang?title=隐患台账";
          break;
        case "zuoyerenyuanguanli":
          name = "zuoyerenyuanguanli?title=作业人员管理";
          break;
      }
      // this.$router.push(prefix + name);
      location.href = prefix + name;
      console.log(item);
    },
    getIcon(iconName) {
      return require("@/assets/images/" + iconName + ".png");
    },
    handleTableRowClick(row) {
      console.log(row);
    },
    convertToChartSeries(monthData) {
      // 固定四个隐患类型（必须和你 levelCounts 的 key 一致）
      const types = ["一般隐患", "较大隐患", "重大隐患", "特别重大隐患"];

      // 初始化每一类的数据数组
      const series = types.map((name) => ({
        name: name,
        type: "bar",
        stack: "total", // 堆叠
        data: [],
      }));

      // 遍历 1~12 个月，把每个月的数值塞进对应数组
      monthData.forEach((item) => {
        const counts = item.levelCounts || {};
        types.forEach((type, idx) => {
          series[idx].data.push(counts[type] || 0);
        });
      });

      return series;
    },
    //隐患管理
    getDangerManage() {
      getDangerCount().then((res) => {
        const { monthLevelCounts, ...left } = res.data;
        // 上面统计数据
        this.riskList = this.formateData(this.riskList, left);
        // 下面堆形图
        this.xRisk = monthLevelCounts.map((item) => item.month + "月");
        this.riskData = this.convertToChartSeries(monthLevelCounts);
      });
    },
    //特殊作业汇总统计
    getSpecialJobManage() {
      getSpecialJobCount().then((res) => {
        const { typeCounts, ...left } = res.data;
        this.specialJobList = this.formateData(this.specialJobList, typeCounts);
      });
    },
    //部门巡检记录汇总
    getInspectRecord() {
      getInspectRecordCount().then((res) => {
        const data = res.data;
        this.tableData = data;
      });
    },
    //巡检点管理
    getInspectPointManage() {
      getInspectPoint().then((res) => {
        const { deptPointCounts, ...left } = res.data;
        this.inspectList = this.formateData(this.inspectList, left);
        this.inspectData = deptPointCounts.map((item) => ({
          value: item.count,
          name: item.department,
        }));
      });
    },
    //计划类型分布
    getPlanTypeManage() {
      getPlanType().then((res) => {
        const typeCounts = res.data.typeCounts || [];
        const planTypesData = typeCounts.map((item) => ({
          name: item.type,
          value: item.count,
          key: item.type,
        }));
        planTypesData.forEach((item) => {
          const index = this.planTypes.findIndex(
            (planItem) => planItem.key === item.key
          );
          if (index !== -1) {
            this.planTypes[index].value = item.value;
          }
        });
        this.planTypes = this.planTypes.sort((a, b) => b.value - a.value);
      });
    },
    //证书到期统计
    getCertExpire() {
      getCertificateExpireStatistics().then((res) => {
        const { workerTypeRatios, ...left } = res.data;
        this.certList = this.formateData(this.certList, left);
        this.certData = workerTypeRatios.map((item) => ({
          value: item.count,
          name: item.workerType,
        }));
      });
    },
    //重大风险源
    getMajorRiskSource() {
      getMajorRiskSourceData().then((res) => {
        const data = res.data;
        this.fengxianList = this.formateData(this.fengxianList, data);
      });
    },
    //变更管理
    getChangeManage(year) {
      getChangeCount({ year }).then((res) => {
        const changeTypeStatistics = res.data.changeTypeStatistics || [];
        if (changeTypeStatistics.length === 0) {
          this.xChange = [];
          this.changeData = [];
          return;
        }
        this.xChange = changeTypeStatistics.map((item) => item.biangengleixing);
        this.changeData = [
          {
            name: "已完成",
            type: "bar",
            data: changeTypeStatistics.map((item) => item.completedCount),
          },
          {
            name: "未完成",
            type: "bar",
            data: changeTypeStatistics.map((item) => item.incompleteCount),
          },
        ];
      });
    },

    initCharts() {
      this.getDangerManage();
      this.getSpecialJobManage();
      this.getInspectRecord();
      this.getInspectPointManage();
      this.getPlanTypeManage();
      this.getCertExpire();
      this.getMajorRiskSource();
      this.getChangeManage(this.selectedYear);
      // this.timer = setInterval(() => {
      //   this.getDangerManage();
      //   setTimeout(() => {
      //     this.riskData = [
      //       {
      //         name: "一般隐患",
      //         type: "bar",
      //         stack: "total",
      //         data: [1, 1, 23, 0, 52, 0, 0, 0, 0, 0, 10, 10],
      //       },
      //       {
      //         name: "较大隐患",
      //         type: "bar",
      //         stack: "total",
      //         data: [1, 0, 44, 0, 0, 0, 0, 0, 0, 0, 20, 10],
      //       },
      //       {
      //         name: "重大隐患",
      //         type: "bar",
      //         stack: "total",
      //         data: [1, 0, 0, 3, 0, 78, 0, 0, 0, 0, 50, 10],
      //       },
      //       {
      //         name: "特别重大隐患",
      //         type: "bar",
      //         stack: "total",
      //         data: [1, 0, 0, 44, 0, 0, 0, 0, 0, 0, 70, 10],
      //       },
      //     ];
      //     setTimeout(() => {
      //       this.riskData = [];
      //     }, 4000);
      //   }, 1000);
      // }, 10000);
    },
  },
};
</script>

<style scoped lang="scss">
.hse-dashboard {
  width: 100vw;
  height: 100vh;
  background: rgba(2, 5, 46, 1);
  color: #fff;
  font-family: "Microsoft YaHei", sans-serif;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.header-left {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  .header-left-top {
    height: ch(45);
    font-size: font-cw(18);
    font-weight: 400;
    line-height: ch(45);
    color: rgba(0, 255, 255, 0.8);
    padding-left: cw(20);
  }

  .header-left-bottom {
    flex: 1;
    font-size: font-cw(18);
    display: flex;
    align-items: center;
    gap: ch(0) cw(0);
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: ch(30) cw(30);
  padding: 0 cw(20);
}

.left-col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-wrap: nowrap;
  gap: ch(15) cw(15);
  padding: 0 0 ch(15) cw(15);
  .table-card {
    height: ch(320);
  }
}
.mid-col {
  display: flex;
  flex-direction: column;
  gap: ch(15) cw(15);
  justify-content: space-between;
  padding: 0 cw(15) ch(15) 0;
  .mid-top {
    display: flex;
    gap: cw(15) ch(15);
    flex: 1;
    .mid-left {
      flex: 1.5;
    }
    .mid-right {
      flex: 1;
    }
  }
  .mid-bottom {
    display: flex;
    gap: cw(15) ch(15);
    flex: 1;
  }
}

.main-container {
  display: grid;
  grid-template-columns: 1fr 2.5fr;
  gap: ch(15) cw(15);
  flex: 1;
}
.zuoye-card {
  height: ch(380);
  ::v-deep .bs-card-content {
    height: 100%;
    align-items: center;
  }

  .zuoye-col {
    height: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ch(14) cw(20);
    padding: ch(0) cw(10);

    .stat-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: ch(8);
      background: rgba(33, 67, 158, 0.26);
      border: 1px solid rgba(14, 74, 125, 1);
      padding: ch(8) cw(12);
      font-size: font-cw(13);
      .stat-content {
        display: flex;
        align-items: center;
        gap: ch(8) cw(8);
      }
      .icon-image {
        width: cw(24);
        height: ch(24);
      }
      .num {
        font-size: font-cw(18);
        font-weight: bold;
        color: #ffd33d;
        margin-right: cw(20);
      }
    }
  }
}

.fengxian-card {
  height: ch(240);
  .risk-cards {
    height: 100%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    text-align: center;
    padding: ch(10) 0;
  }
}

.risk-card .circle {
  width: cw(86);
  height: cw(86);
  border-radius: ch(50);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: font-cw(20);
  font-weight: bold;
  margin: 0 auto 5px;
  color: #aaa;
}
.risk-card.red .circle {
  border: 5px solid #ff6b57;
  color: #ff6b57;
}
.risk-card.green .circle {
  border: 5px solid #00d894;
  color: #00d894;
}
.risk-card.blue .circle {
  border: 5px solid #4a98f7;
  color: #4a98f7;
}
.risk-card .label {
  font-size: font-cw(12);
  color: rgba(255, 255, 255, 0.8);
}
.record-blue {
  color: rgba(78, 194, 234, 1);
}
.record-green {
  color: rgba(80, 199, 108, 1);
}
.record-yellow {
  color: rgba(222, 167, 5, 1);
}
.record-gray {
  color: rgba(78, 82, 94, 1);
}

.risk-chart {
  height: ch(300);
}
.change-chart {
  height: ch(400);
}

// 变更管理年份下拉框深色主题
.dark-select {
  width: cw(150);

  ::v-deep {
    .el-input__inner {
      background: rgba(5, 24, 58, 0.8);
      border: 1px solid rgba(29, 168, 236, 0.4);
      color: #00ffff;
      font-size: font-cw(13);
      height: ch(28);
      line-height: ch(28);
      border-radius: ch(4);
      padding-left: cw(10);
      padding-right: cw(25);
    }
    .el-input__suffix {
      right: cw(5);
      .el-select__caret {
        color: #00ffff;
        font-size: font-cw(12);
      }
    }
    .el-input__inner:hover,
    .el-input__inner:focus {
      border-color: rgba(29, 168, 236, 0.8);
    }
  }
}
</style>

<!-- 下拉弹框样式需要全局作用域 -->
<style lang="scss">
.dark-select-popper {
  background: rgba(5, 24, 58, 0.95) !important;
  border: 1px solid rgba(29, 168, 236, 0.4) !important;
  border-radius: 4px;

  .el-select-dropdown__item {
    color: rgba(255, 255, 255, 0.8);
    font-size: 13px;
  }
  .el-select-dropdown__item:hover,
  .el-select-dropdown__item.hover {
    background: rgba(29, 168, 236, 0.2) !important;
    color: #00ffff;
  }
  .el-select-dropdown__item.selected {
    color: #00ffff;
    font-weight: 700;
  }
  .popper__arrow {
    border-bottom-color: rgba(5, 24, 58, 0.95) !important;
    &::after {
      border-bottom-color: rgba(5, 24, 58, 0.95) !important;
    }
  }
}
</style>
