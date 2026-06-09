<template>
  <div class="dashboard">
    <Header title="设备管理仪表盘" backgroundColor="#02052E">
      <!-- <template #left>
        <div class="env-info">
          <span>温度 25℃</span>
          <span>风速 5m/s</span>
          <span>风向 NNE</span>
        </div>
      </template> -->
    </Header>
    <main class="content">
      <div class="card-container">
        <Card title="设备基本信息" variant="new" class="card" :loading="loadingBasicInfo">
          <EquipBasicInfo @loading="loadingBasicInfo = $event" />
        </Card>
        <Card title="设备检维修管理" variant="new" class="card" :loading="loadingMaintenance">
          <EquipMaintenance @loading="loadingMaintenance = $event" />
        </Card>
      </div>
      <div class="card-container">
        <Card
          title="检测任务执行明细"
          variant="new"
          class="card"
          :loading="loadingInspection"
          @click="handleClick('inspect')"
        >
          <EquipInspection @loading="loadingInspection = $event" />
        </Card>
        <Card title="设备检维修任务管理" variant="new" class="card" :loading="loadingMaintTask">
          <EquipMaintTask @loading="loadingMaintTask = $event" />
        </Card>
      </div>
      <div class="card-container">
        <Card title="设备隐患整改情况" variant="new" class="card" :loading="loadingHazard">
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
          <EquipHazardRect :selectedYear="selectedYear" @loading="loadingHazard = $event" />
        </Card>
        <Card title="设备保养管理" variant="new" class="card" :loading="loadingCare">
          <template #title>
            <el-select
              v-model="selectedType"
              placeholder="请选择设备类型"
              size="small"
              class="dark-select"
              popper-class="dark-select-popper"
              @change="handleTypeChange"
            >
              <el-option
                v-for="type in types"
                :key="type.value"
                :label="type.label"
                :value="type.value"
              />
            </el-select>
          </template>
          <EquipCareManage :selectedType="selectedType" @loading="loadingCare = $event" />
        </Card>
      </div>
    </main>
  </div>
</template>

<script>
import Card from "../components/Card.vue";
import Header from "../components/Header.vue";
import EquipBasicInfo from "./components/EquipBasicInfo.vue";
import EquipInspection from "./components/EquipInspection.vue";
import EquipHazardRect from "./components/EquipHazardRect.vue";
import EquipMaintenance from "./components/EquipMaintenance.vue";
import EquipMaintTask from "./components/EquipMaintTask.vue";
import EquipCareManage from "./components/EquipCareManage.vue";

export default {
  name: "EquipDashboard",
  components: {
    Card,
    Header,
    EquipBasicInfo,
    EquipInspection,
    EquipHazardRect,
    EquipMaintenance,
    EquipMaintTask,
    EquipCareManage,
  },
  data() {
    return {
      selectedYear: new Date().getFullYear(),
      selectedType: "动设备",
      loadingBasicInfo: true,
      loadingMaintenance: true,
      loadingInspection: true,
      loadingMaintTask: true,
      loadingHazard: true,
      loadingCare: true,
    };
  },
  computed: {
    years() {
      const curYear = new Date().getFullYear();
      return Array.from({ length: 4 }).map((_, i) => curYear - 3 + i);
    },
    types() {
      return [
        {
          label: "动设备",
          value: "动设备",
        },
        {
          label: "土建设备",
          value: "土建设备",
        },
        {
          label: "电气设备",
          value: "电气设备",
        },
        {
          label: "静设备",
          value: "静设备",
        },
        {
          label: "仪表设备",
          value: "仪表设备",
        },
      ];
    },
  },
  methods: {
    handleClick(params) {
      console.log(params);
      if (params === "inspect") {
        location.href = `/space-zhonghuazhoushan/app/!/workflow/tezhongshebeiyuejian?title=特种设备月检执行情况`;
      }
    },
    handleYearChange(year) {
      this.selectedYear = year;
    },
    handleTypeChange(type) {
      this.selectedType = type;
    },
  },
};
</script>

<style lang="scss" scoped>
.dashboard {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #02052e;
  overflow: hidden;
}

.env-info {
  display: flex;
  align-items: center;
  height: 100%;
  padding-left: cw(40);
  gap: cw(20);
  font-size: font-cw(14);
  color: rgba(0, 255, 255, 0.8);
}

.content {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(3, minmax(cw(200), 1fr));
  gap: cw(20);
  padding: ch(20) cw(20);
  .card-container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .card {
    height: ch(460);
  }
}
</style>

