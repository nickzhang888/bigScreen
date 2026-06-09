<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-10 14:27:07
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2026-03-24 11:03:21
-->
<template>
  <div class="dashboard">
    <div class="map-container">
      <Map />
    </div>
    <!-- 头部 -->
    <Header title="运营监控中心" />
    <!-- 内容区 -->
    <main class="content">
      <div class="left-column">
        <div class="left-top">
          <Card title="检维修工单统计/年">
            <component :is="currentLeftTopComponent" />
          </Card>
        </div>
        <div class="left-center">
          <Card title="危险作业统计/正实施" class="left-center">
            <component :is="currentLeftCenterComponent" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="整改完成率/年">
            <component :is="currentLeftBottomComponent" />
          </Card>
        </div>
      </div>
      <div class="center-column">
        <div class="card4">
          <!--这里写顶部导航，可以展示不同的内容-->
          <div class="card4-item" v-for="item in 4" :key="item" @click="handleClick(item)"
            :class="{ 'active': item === activeItem }">模块{{ item }}</div>
        </div>
      </div>
      <div class="right-column">
        <div class="left-top">
          <Card title="检维修工单统计/年">
            <component :is="currentRightTopComponent" />
          </Card>
        </div>
        <div class="right-center">
          <Card title="危险作业统计/正实施" class="left-center">
            <component :is="currentRightCenterComponent" />
          </Card>
        </div>
        <div class="left-bottom">
          <Card title="整改完成率/年">
            <component :is="currentRightBottomComponent" />
          </Card>
        </div>
      </div>
    </main>
  </div>
</template>
<script>
import Card from '../components/Card.vue';
import LeftTop from './modules/LeftTop.vue';
import LeftCenter from './modules/LeftCenter.vue';
import LeftBottom from './modules/LeftBottom.vue';
import RightBottom from './modules/RightBottom.vue';
import RightTop from './modules/RightTop.vue';
import RightCenter from './modules/RightCenter.vue';
import Header from '../components/Header.vue';
import Map from './modules/Map.vue';
export default {
  name: 'Home',
  components: {
    Card,
    Header,
    LeftTop,
    LeftCenter,
    LeftBottom,
    RightTop,
    RightCenter,
    RightBottom,
    Map
  },
  data() {
    return {
      activeItem: 1,
      currentLeftTopComponent: 'LeftTop',
      currentLeftCenterComponent: 'LeftCenter',
      currentLeftBottomComponent: 'LeftBottom',
      currentRightTopComponent: 'RightTop',
      currentRightCenterComponent: 'RightCenter',
      currentRightBottomComponent: 'RightBottom',
    }
  },
  methods: {
    handleClick(item) {
      this.activeItem = item;
      if (item === 2) {
        this.currentLeftTopComponent = 'RightTop'
      } else {
        this.currentLeftTopComponent = 'LeftTop'
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.dashboard {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #0B1C27;
  position: relative;
}

.map-container {
  height: 100%;
  width: 100%;
  position: absolute;
}

.content {
  flex: 1;
  display: flex;
  justify-content: space-between;
  gap: cw(20);
  /* 列间距 */
  padding: ch(10) cw(20) ch(10) cw(20);
}

.left-column,
.right-column {
  display: flex;
  flex-direction: column;
  gap: ch(10);
  width: cw(400);
  height: 100%;
  border-radius: cw(4);
}

.left-top {
  height: ch(260);
  width: cw(400);
}

.left-center {
  height: ch(360) !important;
  width: cw(400);
}

.left-bottom {
  height: ch(310);
  width: cw(400);
}

.card4 {
  position: relative;
  width: 100%;
  height: ch(50);
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: cw(20);

  &-item {
    background: rgb(11, 28, 39);
    border: 1px solid #1676A1;
    padding: ch(6) cw(20);
    border-radius: cw(4);
    cursor: pointer;
    font-size: font-cw(18);
  }

  &-item.active {
    background: #073b81;
  }
}

.center-column {
  flex: 2;
  border-radius: cw(4);
}
</style>
