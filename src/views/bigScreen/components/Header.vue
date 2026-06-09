<!--
 * @Descripttion: 大屏头部
 * @Author: xianghaifeng
 * @Date: 2025-09-12 15:03:41
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-11-21 10:29:32
-->
<template>
  <header class="header" :style="{ color, backgroundColor }">
    <div class="left-section">
      <!-- 左侧内容 -->
      <slot name="left"></slot>
    </div>

    <div class="center-section">
      {{ title }}
    </div>

    <div class="right-section">
      <div class="time" v-if="showTime"><span>{{ currentTime }} 星期{{ weekDay }}</span></div>
    </div>
  </header>
</template>

<script>
import { color } from 'echarts'

export default {
  data() {
    return {
      currentTime: '',
      timer: null,
      weekDay: ''
    }
  },
  props: {
    // 标题
    title: {
      type: String,
      default: '大数据可视化看板'
    },
    // 字体颜色
    color: {
      type: String,
      default: '#fff'
    },
    // 是否显示时间
    showTime: {
      type: Boolean,
      default: true
    },
    backgroundColor: {
      type: String,
      default: '#0f1c2c'
    }
  },
  created() {
    this.weekDay = ['日', '一', '二', '三', '四', '五', '六'][new Date().getDay()]
  },
  mounted() {
    if (this.showTime) {
      this.updateTime()
      this.timer = setInterval(this.updateTime, 1000)
    }
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    updateTime() {
      const date = new Date()
      const year = date.getFullYear()
      const month = date.getMonth() + 1
      const day = date.getDate()

      this.currentTime = `${year}年${month}月${day}日 `
        + date.toTimeString().substr(0, 8)

      const weekDays = ['日', '一', '二', '三', '四', '五', '六']
      this.weekDay = weekDays[date.getDay()]
    }
  }
}
</script>

<style lang="scss" scoped>
.header {
  position: relative;
  width: 100%;
  height: ch(100);
  background-image: url('@/assets/images/top.png');
  background-size: 100% 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  // background-color: #0B1C27;

  .left-section {
    flex: 1;
    height: ch(100);
    text-align: left;
  }

  .center-section {
    flex: 1;
    height: ch(70);
    text-align: center;
    font-size: font-cw(32);
    font-weight: 500;
    letter-spacing: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: ch(10);
  }

  .right-section {
    flex: 1;
    height: ch(80);
    text-align: right;
    font-size: font-cw(20);
    font-family: monospace;

    .time {
      padding-right: cw(40);
      color: rgba(0, 255, 255, 0.8);
    }
  }
}
</style>