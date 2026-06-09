<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-10 14:27:07
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-11-24 09:56:58
-->
<template>
  <div class="dashboard">
    <div class="map-container">
      <!-- <Map /> -->
    </div>
    <!-- 头部 -->
    <Header title="看板名称" backgroundColor="#02052E">
      <template #left>
        <div class="header-left">
          <div class="header-left-top">26℃ 多云 （2.8m/s）东风(NNE)</div>
          <div class="header-left-bottom ">
            <div class="card4-item" v-for="item in 4" :key="item" @click="handleClick(item)"
              :class="{ 'active': item === activeModule }">模块{{ item }}</div>
          </div>
        </div>
      </template>
    </Header>
    <!-- 内容区 -->
    <main class="content">
      <div class="content-top">
        <div class="content-top-left">
          <Card title="标题一" variant="new">
            <template #title>
              <el-select class="search-select" v-model="currentLeftTopComponent" size="mini" placeholder="请选择">
                <el-option label="模块A" value="BerthCardList" />
                <el-option label="模块B" value="RightBottom" />
              </el-select>
            </template>
            <component :is="currentLeftTopComponent" :list="berthData" />
          </Card>
        </div>
        <div class="content-top-right">
          <Card title="标题一" variant="new">
            <component :is="currentLeftCenterComponent" />
          </Card>
        </div>
      </div>
      <div class="content-bottom">
        <div class="content-bottom-left">
          <Card title="标题一" variant="new">
            <component :is="currentRightBottomComponent" />
          </Card>
        </div>
        <div class="content-bottom-right">
          <Card title="标题一" variant="new">
            <template #title>
              <el-select class="search-select" v-model="currentLeftTopComponent" size="mini" placeholder="请选择">
                <el-option label="模块A" value="BerthCardList" />
                <el-option label="模块B" value="RightBottom" />
              </el-select>
            </template>
            <component :is="currentRightCenterComponent" :list="berthData" />
          </Card>
        </div>
      </div>
    </main>
  </div>
</template>
<script>
import Card from '../components/Card.vue';
import Header from '../components/Header.vue';
import Map from '../components/MapContainer.vue';
import LeftTop from '../demo/modules/LeftTop.vue';
import LeftBottom from '../demo/modules/LeftBottom.vue'
import RightCenter from '../demo/modules/RightCenter.vue';
import RightBottom from '../demo/modules/RightBottom.vue';
import RightTop from '../demo/modules/RightTop.vue';
import BerthCardList from '../components/BerthCardList.vue';
import { mapState, mapActions } from 'vuex';
export default {
  name: 'Home',
  components: {
    Card,
    Header,
    Map,
    LeftBottom,
    RightCenter,
    RightBottom,
    RightTop,
    LeftTop,
    BerthCardList
  },
  data() {
    return {
      berthData: [
        {
          status: 'running',        // 状态: running=橙色, 其他=蓝色
          statusText: '进行中',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        },
        {
          status: 'pending',
          statusText: '未开始',
          berthName: '4#泊位',
          shipName: '思杰21',
          quantity: '0.271',
          unit: '万吨',
          cargoName: '出口退税低硫燃料油',
          operationCode: 'D-02',
          operationType: '装油作业'
        }
      ],
      currentLeftTopComponent: 'BerthCardList',
      currentLeftCenterComponent: 'LeftTop',
      currentLeftBottomComponent: 'LeftBottom',
      currentRightTopComponent: 'RightCenter',
      currentRightCenterComponent: 'LeftBottom',
      currentRightBottomComponent: 'RightBottom',
    }
  },
  computed: {
    ...mapState({
      activeModule: state => state.app.activeModule
    }),
  },
  methods: {
    ...mapActions({
      changeModule: 'app/changeModule',
    }),
    handleClick(item) {
      this.changeModule(item);
      if (item === 1) {
        this.currentLeftTopComponent = 'BerthCardList';
        this.currentLeftCenterComponent = '';
        this.currentLeftBottomComponent = 'LeftBottom';
        this.currentRightTopComponent = 'RightCenter';
        this.currentRightCenterComponent = '';
        this.currentRightBottomComponent = 'RightBottom';
      } else if (item === 2) {
        this.currentLeftTopComponent = 'RightBottom';
        this.currentLeftCenterComponent = '';
        this.currentLeftBottomComponent = 'RightTop';
        this.currentRightTopComponent = 'LeftTop';
        this.currentRightCenterComponent = '';
        this.currentRightBottomComponent = 'LeftTop';
      }
    }
  }
};
</script>
<style lang="scss" scoped>
.dashboard {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background: #02052E;
  position: relative;
}

.header-left {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0 cw(20);

  .header-left-top {
    height: ch(45);
    font-size: font-cw(18);
    font-weight: 400;
    line-height: ch(45);
    color: rgba(0, 255, 255, 0.8);
    padding-left: cw(20);
  }

  .header-left-bottom {
    flex: 1;
    font-size: font-cw(18);
    display: flex;
    align-items: center;
    gap: cw(0);
  }
}

.map-container {
  height: 100%;
  width: 100%;
  position: absolute;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: cw(20);
  /* 列间距 */
  padding: cw(10);

  &-top {
    width: 100%;
    height: ch(460);
    display: flex;
    gap: ch(20);

    &-left {
      width: cw(780);
      height: ch(460);
    }

    &-right {
      flex: 1;
    }
  }

  &-bottom {
    height: ch(460);
    display: flex;
    gap: ch(20);

    &-left {
      flex: 1;
    }

    &-right {
      width: cw(780);
      height: ch(460);
    }
  }
}

.card4 {
  position: relative;
  width: 100%;
  height: ch(140);
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: cw(20);

  &-item {
    background: url('@/assets/images/menu-link.png');
    background-size: 100% 100%;
    // border: 1px solid #1676A1;
    padding: ch(9) cw(35);
    border-radius: cw(4);
    cursor: pointer;
    font-size: font-cw(18);

    &:hover {
      background: url('@/assets/images/menu-hover.png');
      background-size: 100% 100%;
    }
  }

  &-item.active {
    background: url('@/assets/images/menu-select.png');
    background-size: 100% 100%;
  }
}

.search-select {
  width: cw(120);
}

/* 新增样式覆盖 */
::v-deep .el-select {
  .el-input {
    font-size: 14px;
    font-weight: 700;
  }

  .el-select__caret {
    font-size: 14px;
  }

  // 输入框背景
  .el-input__inner {
    background-color: #0F2C56 !important;
    border: 2px solid rgba(29, 168, 236, 0.6) !important;
    color: rgba(29, 168, 236, 1) !important;
    border-radius: 4px;
    height: ch(28) !important;
    line-height: ch(28) !important;
    padding: 0 cw(15) !important;

    &::placeholder {
      color: rgba(29, 168, 236, 1);
    }
  }

  // 下拉箭头颜色
  .el-input__suffix {
    right: cw(5) !important;

    .el-icon-arrow-up {
      color: rgba(29, 168, 236, 1) !important;
    }
  }
}
</style>
