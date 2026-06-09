<template>
  <div class="stat-row">
    <div v-for="(item, index) in data" :key="index" class="stat-item">
      <div class="stat-label">{{ item.label }}</div>
      <div class="stat-value">
        {{ item.value }}
        <span class="stat-unit" v-if="item.unit">{{ item.unit }}</span>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  name: "StatColumn",
  props: {
    data: {
      type: Array,
      default: () => [],
    },
  },
  computed: {},
};
</script>
<style scoped lang="scss">
.stat-row {
  display: flex;
  flex-wrap: nowrap;
  flex-direction: column;
  justify-content: space-around;
  align-items: flex-start;
  gap: cw(10);

  .stat-item {
    // text-align: center;
    .stat-label {
      font-size: font-cw(12);
      color: #fff;
    }
    .stat-value {
      font-size: font-cw(16);
      font-weight: bold;
      margin-bottom: ch(5);
      color: #00d188;
    }
    .stat-unit {
      font-size: font-cw(12);
    }
  }
}
</style>
