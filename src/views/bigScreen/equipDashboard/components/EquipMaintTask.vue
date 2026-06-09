<template>
  <div class="maint-task">
    <div class="tabs">
      <div
        v-for="tab in tabs"
        :key="tab.key"
        :class="['tab', { active: activeTab === tab.key }]"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
      </div>
    </div>
    <div class="table-wrap">
      <AutoScrollTable
        :columns="columns"
        :data-source="activeTab === 'self' ? selfData : outData"
        :speed="50"
        :show-header="true"
      >
      </AutoScrollTable>
    </div>
  </div>
</template>

<script>
import AutoScrollTable from "../../components/AutoScrollTable.vue";
import { getRepairTaskManage } from "@/api/modules/equip";

export default {
  components: { AutoScrollTable },
  data() {
    return {
      activeTab: "self",
      tabs: [
        { key: "self", label: "自主" },
        { key: "out", label: "委外" },
      ],
      columns: [
        { title: "设备名称", dataIndex: "deviceName" },
        { title: "发起时间", dataIndex: "createdAt" },
        { title: "当前工作", dataIndex: "currentWork" },
        { title: "办理人", dataIndex: "handler" },
      ],
      selfData: [],
      outData: [],
    };
  },
  mounted() {
    this.getRepairTask();
  },
  methods: {
    getRepairTask() {
      this.$emit("loading", true);
      getRepairTaskManage()
        .then((res) => {
          if (res.code == 200) {
            this.selfData = res.data.self;
            this.outData = res.data.outsource;
          }
        })
        .finally(() => {
          this.$emit("loading", false);
        });
    },
  },
};
</script>

<style lang="scss" scoped>
.maint-task {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.tabs {
  display: flex;
  border-radius: cw(4);
  overflow: hidden;
  padding-bottom: ch(8);
}

.tab {
  padding: ch(8) cw(24);
  font-size: font-cw(13);
  color: #ffffff;
  cursor: pointer;
  background: #0b1852;
  &:first-child {
    border-radius: cw(12) 0 0 cw(12);
  }
  &:last-child {
    border-radius: 0 cw(4) cw(4) 0;
  }
  &.active {
    background: #2e32d4;
    color: #ffffff;
  }
}

.table-wrap {
  flex: 1;
  min-height: 0;
}
</style>
