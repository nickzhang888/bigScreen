<template>
  <div class="cards-container" ref="containerRef" @mouseenter="stopScroll" @mouseleave="startScroll">
    <div ref="contentRef" class="cards-content">
      <div v-for="(item, index) in list" :key="'original-' + index" class="berth-card"
        @click="handleCardClick(item, index)">

        <div class="status-ribbon"
          :class="{ 'ribbon-orange': item.status === 'running', 'ribbon-blue': item.status !== 'running' }">
          <span class="status-text">{{ item.statusText }}</span>
        </div>

        <div class="info-section info-left">
          <div class="main-text">{{ item.berthName }}</div>
          <div class="sub-text">{{ item.shipName }}</div>
        </div>

        <div class="info-section info-center">
          <div class="quantity-text">数量{{ item.quantity }}{{ item.unit }}</div>
          <div class="arrow-wrapper">
            <div class="arrow-line"></div>
            <div class="arrow-head"></div>
          </div>
          <div class="cargo-text text-ellipsis" :title="item.cargoName">
            {{ item.cargoName }}
          </div>
        </div>

        <div class="info-section info-right">
          <div class="code-text">{{ item.operationCode }}</div>
          <div class="type-text">{{ item.operationType }}</div>
        </div>

      </div>
      <!-- 复制内容，用于无缝滚动 -->
      <template v-if="shouldShowCopy">
        <div v-for="(item, index) in list" :key="'copy-' + index" class="berth-card"
          @click="handleCardClick(item, index)">

          <div class="status-ribbon"
            :class="{ 'ribbon-orange': item.status === 'running', 'ribbon-blue': item.status !== 'running' }">
            <span class="status-text">{{ item.statusText }}</span>
          </div>

          <div class="info-section info-left">
            <div class="main-text">{{ item.berthName }}</div>
            <div class="sub-text">{{ item.shipName }}</div>
          </div>

          <div class="info-section info-center">
            <div class="quantity-text">数量{{ item.quantity }}{{ item.unit }}</div>
            <div class="arrow-wrapper">
              <div class="arrow-line"></div>
              <div class="arrow-head"></div>
            </div>
            <div class="cargo-text text-ellipsis" :title="item.cargoName">
              {{ item.cargoName }}
            </div>
          </div>

          <div class="info-section info-right">
            <div class="code-text">{{ item.operationCode }}</div>
            <div class="type-text">{{ item.operationType }}</div>
          </div>

        </div>
      </template>
    </div>
  </div>
</template>

<script>
export default {
  name: 'BerthCardList',
  props: {
    // 接收外部传入的数据列表
    list: {
      type: Array,
      default: () => []
    },
    // 滚动速度（像素/秒）
    speed: {
      type: Number,
      default: 30
    },
    // 滚动间隔（毫秒）
    interval: {
      type: Number,
      default: 1000
    }
  },
  data() {
    return {
      containerRef: null,
      contentRef: null,
      scrollTimer: null,
      isScrolling: false,
      shouldShowCopy: false, // 控制是否显示复制内容
      resizeObserver: null // 用于监听容器大小变化
    }
  },
  mounted() {
    this.containerRef = this.$refs.containerRef
    this.contentRef = this.$refs.contentRef
    // 组件加载完成后延迟启动滚动
    setTimeout(() => {
      this.startScroll()
    }, this.interval)
    // 添加窗口大小变化事件监听
    window.addEventListener('resize', this.handleResize)
    // 添加容器大小变化监听
    if (window.ResizeObserver) {
      this.resizeObserver = new ResizeObserver(this.handleResize)
      this.resizeObserver.observe(this.containerRef)
    }
  },
  beforeDestroy() {
    this.stopScroll()
    // 移除窗口大小变化事件监听
    window.removeEventListener('resize', this.handleResize)
    // 移除容器大小变化监听
    if (this.resizeObserver) {
      this.resizeObserver.disconnect()
    }
  },
  methods: {
    startScroll() {
      if (this.isScrolling || !this.contentRef || !this.containerRef) return

      this.isScrolling = true
      // 先获取原始内容高度（未显示复制内容时）
      const originalContentHeight = this.contentRef.scrollHeight
      const containerHeight = this.containerRef.clientHeight
      // 如果原始内容高度小于容器高度，不需要滚动和显示复制内容
      if (originalContentHeight <= containerHeight) {
        this.isScrolling = false
        this.shouldShowCopy = false
        return
      }
      // 否则需要显示复制内容以实现无缝滚动
      this.shouldShowCopy = true
      // 等待DOM更新后再计算单份内容高度
      this.$nextTick(() => {
        const scrollHeight = this.contentRef.scrollHeight
        const singleContentHeight = scrollHeight / 2

        // 使用requestAnimationFrame实现更流畅的滚动
        const scrollDistancePerFrame = this.speed / 60 // 假设60fps
        let startTime = null
        let currentScrollTop = 0

        const animateScroll = (timestamp) => {
          if (!startTime) startTime = timestamp
          const elapsed = timestamp - startTime
          const expectedFrame = elapsed / (1000 / 60) // 预期帧数

          currentScrollTop = this.containerRef.scrollTop
          if (currentScrollTop >= singleContentHeight) {
            // 到达单份内容底部，重置到顶部，实现无缝滚动
            this.containerRef.scrollTop = 0
            startTime = null
          } else {
            // 平滑向下滚动
            this.containerRef.scrollTop += scrollDistancePerFrame
          }

          this.scrollTimer = requestAnimationFrame(animateScroll)
        }

        this.scrollTimer = requestAnimationFrame(animateScroll)
      })
    },
    stopScroll() {
      if (this.scrollTimer) {
        cancelAnimationFrame(this.scrollTimer)
        this.scrollTimer = null
      }
      this.isScrolling = false
    },
    handleResize() {
      // 窗口大小变化时重新检查是否需要滚动
      this.stopScroll()
      this.startScroll()
    },
    /**
     * 卡片点击事件
     */
    handleCardClick(item, index) {
      this.$emit('card-click', { item, index })
    }
  },
  watch: {
    // 监听列表数据变化，重新检查是否需要显示复制内容
    list: {
      handler() {
        this.stopScroll()
        // 等待DOM更新后再检查
        this.$nextTick(() => {
          this.startScroll()
        })
      },
      deep: true
    }
  }
}
</script>

<style scoped lang="scss">
/* 容器背景，模拟深色大背景 */
.cards-container {
  /* background-color: #050a1f; */
  /* 深蓝背景 */
  width: 100%;
  height: 100%;
  /* max-width: 600px; */
  /* 可根据需要调整宽度 */
  box-sizing: border-box;
  overflow-y: auto;
  position: relative;
  -ms-overflow-style: none;
  /* IE/Edge */
  scrollbar-width: none;
  /* Firefox */
}

.cards-container::-webkit-scrollbar {
  display: none;
  /* Chrome/Safari/Edge */
}

/* 内容区域 */
/* .cards-content {
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
} */

/* 单个卡片样式 */
.berth-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(90deg, rgba(12, 22, 54, 1) 0%, rgba(8, 13, 32, 1) 100%);
  margin-bottom: 3px;
  padding: 15px 20px 15px 50px;
  /* 左边padding留给旗帜 */
  border-radius: 4px;
  color: #fff;
  height: 80px;
  /* 固定高度保持一致性 */
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: linear-gradient(90deg, rgba(18, 30, 70, 1) 0%, rgba(12, 18, 45, 1) 100%);
  }
}

/* --- 左侧状态旗帜 --- */
.status-ribbon {
  position: absolute;
  /* top: 10px; */
  /* 距离顶部距离 */
  left: 15px;
  width: 18px;
  height: 70px;
  /* 旗帜高度 */
  display: flex;
  align-items: center;
  justify-content: center;
  /* 使用 clip-path 绘制燕尾形状 */
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%);
  color: #fff;
  font-size: 12px;
  line-height: 1.2;
  text-align: center;
  padding-bottom: 10px;
  /* 为了避开燕尾缺口 */
}

.status-text {
  writing-mode: vertical-rl;
  /* 文字竖排 */
  letter-spacing: 2px;
}

.ribbon-orange {
  background: linear-gradient(to bottom, #E85C34, #D94424);
  box-shadow: 0 2px 5px rgba(232, 92, 52, 0.4);
}

.ribbon-blue {
  background: linear-gradient(to bottom, #1E8EFC, #0E6ADB);
  box-shadow: 0 2px 5px rgba(30, 142, 252, 0.4);
}

/* --- 通用布局 --- */
.info-section {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* --- 左侧：泊位 --- */
.info-left {
  align-items: center;
  width: 25%;
  margin-left: 10px;
}

.info-left .main-text {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 5px;
}

.info-left .sub-text {
  font-size: 16px;
  color: #5b7aa6;
  /* 灰蓝色 */
}

/* --- 中间：箭头与数量 --- */
.info-center {
  align-items: center;
  width: 45%;
  padding: 0 10px;
}

.quantity-text {
  font-size: 16px;
  color: #fff;
}

/* 箭头样式 */
.arrow-wrapper {
  position: relative;
  width: 100%;
  height: 2px;
  background-color: #23d0b3;
  /* 青绿色 */
  margin: 6px 0;
}

.arrow-head {
  position: absolute;
  right: 0;
  top: -3px;
  width: 0;
  height: 0;
  border-top: 4px solid transparent;
  border-bottom: 4px solid transparent;
  border-left: 6px solid #23d0b3;
}

.cargo-text {
  font-size: 14px;
  color: #487db6;
  width: 100%;
  text-align: center;
}

/* 文本超长省略 */
.text-ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* --- 右侧：代码 --- */
.info-right {
  align-items: center;
  width: 30%;
}

.info-right .code-text {
  font-size: 24px;
  font-weight: bold;
  color: #3b9dfc;
  /* 亮蓝色 */
  margin-bottom: 5px;
}

.info-right .type-text {
  font-size: 14px;
  color: #3b9dfc;
}
</style>