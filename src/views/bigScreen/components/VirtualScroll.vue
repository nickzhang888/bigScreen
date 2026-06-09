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
    <div class="list-body" ref="bodyWrapper" @scroll.passive="handleScroll">
      <!-- 幻影容器：在正常流中撑出总高度 -->
      <div class="list-phantom" :style="{ height: phantomHeight + 'px' }">
        <!-- 可见行容器：绝对定位 + transform 偏移到正确位置 -->
        <div
          class="list-rows"
          :style="{ transform: `translateY(${offsetY}px)` }"
        >
          <div
            v-for="{ row, sourceIndex } in visibleData"
            :key="sourceIndex"
            class="list-row"
            :style="{ height: rowHeight + 'px' }"
            @click="handleRowClick(row, sourceIndex)"
          >
            <div
              v-for="(col, colIndex) in columns"
              :key="colIndex"
              class="list-cell"
            >
              <slot
                v-if="$scopedSlots[col.dataIndex]"
                :name="col.dataIndex"
                :row="row"
                :value="row[col.dataIndex]"
              />
              <span v-else>{{ row[col.dataIndex] }}</span>
            </div>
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
    columns: {
      type: Array,
      required: true,
    },
    dataSource: {
      type: Array,
      required: true,
    },
    speed: {
      type: Number,
      default: 30,
    },
    showHeader: {
      type: Boolean,
      default: true,
    },
    // 行高（px），虚拟滚动必须固定行高
    rowHeight: {
      type: Number,
      default: 40,
    },
    // 可视区域上下额外渲染的缓冲行数
    buffer: {
      type: Number,
      default: 10,
    },
  },
  data() {
    return {
      isHover: false,
      viewportHeight: 0,
      currentOffsetY: 0,
      currentVisibleData: [],
    };
  },
  computed: {
    totalCount() {
      return this.dataSource.length;
    },
    phantomHeight() {
      const dataHeight = this.totalCount * this.rowHeight;
      return this.needsScroll ? dataHeight + this.viewportHeight : dataHeight;
    },
    visibleCount() {
      return Math.ceil(this.viewportHeight / this.rowHeight);
    },
    visibleData() {
      return this.currentVisibleData;
    },
    offsetY() {
      return this.currentOffsetY;
    },
    needsScroll() {
      return this.totalCount * this.rowHeight > this.viewportHeight;
    },
  },
  watch: {
    dataSource(newVal) {
      this.applyFrozenData(newVal);
      this.$nextTick(() => {
        this.updateViewportHeight();
        this.syncScrollSource();
        this.resetScroll();
      });
    },
  },
  created() {
    this._scrollAccumulator = 0;
    // 冻结初始数据
    this.applyFrozenData(this.dataSource);
  },
  mounted() {
    this.$nextTick(() => {
      this.updateViewportHeight();
      this.syncScrollSource();
      this.updateVisibleRows(0);
      if (this.needsScroll) {
        this.startScroll();
      }
    });
    this._resizeObserver = new ResizeObserver(() => {
      this.updateViewportHeight();
      this.syncScrollSource();
      this.updateVisibleRows(0);
    });
    this._resizeObserver.observe(this.$refs.bodyWrapper);
  },
  beforeDestroy() {
    this.stopScroll();
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
    }
  },
  methods: {
    /**
     * 冻结 dataSource，阻止 Vue 2 深度响应式劫持。
     * 10 万条数据如果走响应式，初始化时会遍历所有属性添加 getter/setter，页面直接卡死。
     * 冻结后 Vue 2 跳过响应式处理，渲染仍正常。
     */
    applyFrozenData(data) {
      if (!data || !data.length) {
        this._sourceData = [];
        this._doubledSource = [];
        return;
      }
      for (let i = 0, len = data.length; i < len; i++) {
        if (!Object.isFrozen(data[i])) {
          Object.freeze(data[i]);
        }
      }
      Object.freeze(data);
      this._sourceData = data;
      this._doubledSource = null;
    },

    syncScrollSource() {
      if (!this._sourceData || !this._sourceData.length) {
        this._doubledSource = [];
        return;
      }
      this._doubledSource = this.needsScroll
        ? [...this._sourceData, ...this._sourceData]
        : this._sourceData;
    },

    updateViewportHeight() {
      const wrapper = this.$refs.bodyWrapper;
      if (!wrapper) return;
      this.viewportHeight = wrapper.clientHeight;
    },

    updateVisibleRows(scrollTop) {
      const total = this.totalCount;
      if (total === 0) {
        this.currentVisibleData = [];
        this.currentOffsetY = 0;
        return;
      }

      const rh = this.rowHeight;
      const rawStart = Math.floor(scrollTop / rh) - this.buffer;
      const rawEnd =
        Math.ceil(scrollTop / rh) + this.visibleCount + this.buffer;
      const start = Math.max(0, rawStart);
      const end = Math.min(this.needsScroll ? total * 2 : total, rawEnd);
      const count = end - start;

      // 初始化行池
      this._rowPool = this._rowPool || [];
      while (this._rowPool.length < count) {
        this._rowPool.push({ row: null, sourceIndex: 0 });
      }

      // 填充行池数据
      const doubled = this._doubledSource;
      this._rowPool.forEach((item, i) => {
        const idx = start + i;
        item.row = doubled[idx];
        item.sourceIndex = idx % total;
      });
      this.currentOffsetY = start * rh;
      this.currentVisibleData = this._rowPool.slice(0, count);
    },

    resetScroll() {
      const wrapper = this.$refs.bodyWrapper;
      if (wrapper) wrapper.scrollTop = 0;
      this.updateVisibleRows(0);
      this.stopScroll();
      if (this.needsScroll) {
        this.startScroll();
      }
    },

    handleScroll() {
      const wrapper = this.$refs.bodyWrapper;
      if (!wrapper) return;
      this.updateVisibleRows(wrapper.scrollTop);
    },

    startScroll() {
      if (this.timer) return;

      const wrapper = this.$refs.bodyWrapper;
      if (!wrapper) return;

      const totalHeight = this.totalCount * this.rowHeight;
      this.timer = setInterval(() => {
        if (!this.isHover) {
          let next = wrapper.scrollTop + 1;
          if (next >= totalHeight) {
            next = next - totalHeight;
          }
          wrapper.scrollTop = next;
          this.updateVisibleRows(next);
        }
      }, this.speed);
    },

    stopScroll() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },

    handleMouseEnter() {
      this.isHover = true;
    },

    handleMouseLeave() {
      this.isHover = false;
    },

    handleWheel(event) {
      const wrapper = this.$refs.bodyWrapper;
      if (!wrapper) return;
      const maxScroll = this.totalCount * this.rowHeight;
      let next = wrapper.scrollTop + event.deltaY;
      if (next < 0) {
        next = maxScroll;
      }
      if (next >= maxScroll) {
        next = next - maxScroll;
      }
      wrapper.scrollTop = next;
      this.updateVisibleRows(next);
    },

    handleRowClick(row, sourceIndex) {
      this.$emit("row-click", { row, index: sourceIndex });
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
  position: relative;

  &::-webkit-scrollbar {
    display: none;
  }
}

.list-phantom {
  position: relative;
}

.list-rows {
  display: flex;
  flex-direction: column;
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  will-change: transform;
}

.list-row {
  display: flex;
  box-sizing: border-box;
  border-bottom: 1px solid #133b83;
  cursor: pointer;
  transition: background 0.2s;
  flex-shrink: 0;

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
