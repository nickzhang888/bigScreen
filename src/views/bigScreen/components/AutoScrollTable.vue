<!--
 * @Descripttion: 自动滚动表格组件
 * @Author: xianghaifeng
 * @Date: 2025-10-29 09:27:12
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-29 11:10:23
-->

<template>
  <div
    class="auto-scroll-list"
    ref="wrapper"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @wheel.prevent="handleWheel"
  >
    <!-- 表头 -->
    <div v-if="showHeader" class="list-header">
      <div
        v-for="(col, index) in columns"
        :key="index"
        class="list-cell header-cell"
      >
        {{ col.title }}
      </div>
    </div>

    <!-- 内容区 -->
    <div class="list-body" ref="bodyWrapper">
      <div class="list-rows">
        <!-- 渲染两份数据，用于无缝滚动 -->
        <div
          v-for="(row, rowIndex) in displayData"
          :key="rowIndex"
          class="list-row"
          @click="handleRowClick(row, rowIndex)"
        >
          <div
            v-for="(col, colIndex) in columns"
            :key="colIndex"
            class="list-cell"
          >
            <!-- 优先使用自定义插槽 -->
            <slot
              v-if="$scopedSlots[col.dataIndex]"
              :name="col.dataIndex"
              :row="row"
              :value="row[col.dataIndex]"
            />
            <!-- 默认渲染 -->
            <span v-else>{{ row[col.dataIndex] }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AutoScrollList",
  props: {
    // 列
    columns: {
      type: Array,
      required: true,
    },
    // 数据源
    dataSource: {
      type: Array,
      required: true,
    },
    // 滚动速度
    speed: {
      type: Number,
      default: 30,
    },
    // 是否显示表头
    showHeader: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      timer: null,
      isHover: false,
      needsScroll: false,
    };
  },
  computed: {
    displayData() {
      return this.needsScroll
        ? [...this.dataSource, ...this.dataSource]
        : this.dataSource;
    },
  },
  watch: {
    dataSource() {
      this.$nextTick(() => {
        this.checkScroll();
      });
    },
  },
  mounted() {
    this.$nextTick(() => {
      this.checkScroll();
    });
  },
  beforeDestroy() {
    this.stopScroll();
  },
  methods: {
    checkScroll() {
      const wrapper = this.$refs.bodyWrapper;
      if (!wrapper) return;
      const rows = wrapper.querySelector(".list-rows");
      if (!rows) return;

      // 数据变化时重置滚动位置，避免内容跳变
      wrapper.scrollTop = 0;

      const needed =
        rows.scrollHeight / (this.needsScroll ? 2 : 1) > wrapper.clientHeight;
      this.needsScroll = needed;

      this.$nextTick(() => {
        this.stopScroll();
        if (this.needsScroll) {
          this.startScroll();
        }
      });
    },

    startScroll() {
      if (this.timer) return;
      this.timer = setInterval(() => {
        if (this.isHover) return;
        const wrapper = this.$refs.bodyWrapper;
        if (!wrapper) return;
        wrapper.scrollTop += 1;

        if (wrapper.scrollTop >= wrapper.scrollHeight / 2) {
          wrapper.scrollTop = 0;
        }
      }, this.speed);
    },

    stopScroll() {
      clearInterval(this.timer);
      this.timer = null;
    },

    handleMouseEnter() {
      this.isHover = true;
    },

    handleMouseLeave() {
      this.isHover = false;
    },

    handleWheel(event) {
      if (!this.needsScroll) return;
      const wrapper = this.$refs.bodyWrapper;
      if (!wrapper) return;
      wrapper.scrollTop += event.deltaY;

      if (wrapper.scrollTop < 0) {
        wrapper.scrollTop = wrapper.scrollHeight / 2;
      }
      if (wrapper.scrollTop >= wrapper.scrollHeight / 2) {
        wrapper.scrollTop = 0;
      }
    },

    /**
     * 行点击事件
     */
    handleRowClick(row, rowIndex) {
      const realIndex = rowIndex % this.dataSource.length;
      this.$emit("row-click", { row, index: realIndex });
    },
  },
};
</script>

<style lang="scss" scoped>
.auto-scroll-list {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  font-size: font-cw(12);
}

.list-header {
  display: flex;
  background: #073b81;
  font-weight: bold;
  font-size: font-cw(14);
  flex-shrink: 0;
}

.list-body {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  overflow-y: auto;

  &::-webkit-scrollbar {
    display: none;
  }
}

.list-rows {
  display: flex;
  flex-direction: column;
}

.list-row {
  display: flex;
  border-bottom: 1px solid #133b83;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: rgba(0, 195, 255, 0.1);
  }
}

.list-cell {
  flex: 1;
  padding: cw(10) ch(10);
  display: flex;
  align-items: center;
}
</style>
