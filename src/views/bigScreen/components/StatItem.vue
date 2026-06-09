<template>
  <div class="stat-row" :style="styleVar">
    <div v-for="(item, index) in data" :key="index" class="stat-item">
      <div class="stat-label">{{ item.label }}</div>
      <div
        class="stat-value"
        :style="{ color: item.color ? item.color : '#fff' }"
      >
        {{ item.value }}
        <span class="stat-unit" v-if="item.unit">{{ item.unit }}</span>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "StatItem",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
  },
  computed: {
    /**
     * 统计项数量
     */
    styleVar() {
      return {
        "--num": this.data.length,
      };
    },
  },
};
</script>
<style scoped lang="scss">
.stat-row {
  display: grid;
  grid-template-columns: repeat(var(--num), 1fr);
  gap: cw(10);
  margin-bottom: ch(15);
  .stat-item {
    text-align: center;
    .stat-label {
      font-size: font-cw(12);
      color: rgba(194, 222, 255, 0.6);
    }
    .stat-value {
      font-size: font-cw(24);
      font-weight: bold;
      margin-bottom: ch(5);
    }
    .stat-unit {
      font-size: font-cw(12);
      color: rgba(194, 222, 255, 0.6);
    }
  }
}
</style>
