<template>
  <div class="bar-list">
    <div class="bar-item" v-for="(item, index) in data" :key="index">
      <el-tooltip class="item" :content="item.name" placement="top">
        <span class="item-label" :title="item.name">
          {{ item.name.length > 4 ? item.name.slice(0, 4) + "..." : item.name }}
        </span>
      </el-tooltip>
      <div class="bar-bg">
        <div
          class="bar-fill"
          :style="{ width: (item.value / maxNum) * 100 + '%' }"
        ></div>
      </div>
      <span class="count">{{ item.value }}</span>
    </div>
  </div>
</template>
<script>
export default {
  name: "ProgressStatistic",
  props: {
    // 定义类型
    data: {
      type: Array,
      default: () => [],
    },
    maxNum: {
      type: Number,
      default: 0,
    },
  },
  computed: {
    maxNum() {
      const nums = this.data.map((item) => item.value);
      return Math.max(...nums);
    },
  },
};
</script>
<style scoped lang="scss">
.bar-list {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  gap: ch(10) cw(10);
  height: 100%;
  padding: ch(20) cw(20);
}
.bar-item {
  display: flex;
  align-items: center;
  gap: ch(8) cw(8);
  font-size: font-cw(12);
  .item-label {
    width: cw(70);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
.bar-bg {
  flex: 1;
  height: ch(8);
  background: rgba(74, 152, 247, 0.2);
  border-radius: 0 ch(4) ch(4) 0;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #4a98f7, #4ac0ff);
  border-radius: 0 ch(4) ch(4) 0;
}
.bar-item .count {
  width: cw(20);
  text-align: right;
  color: rgba(69, 219, 255, 1);
}
</style>
