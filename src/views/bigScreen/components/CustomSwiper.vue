<!--
 * @Descripttion: 自定义轮播图组件
 * @Author: xianghaifeng
 * @Date: 2025-09-30 11:29:49
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-29 09:27:00
-->
<template>
  <div class="swiper-container">
    <swiper :options="swiperOptions" ref="mySwiper">
      <!-- 轮播项 -->
      <swiper-slide v-for="(item, index) in swiperItems" :key="index">
        <div class="swiper-slide-content">
          <slot :item="item" :index="index"></slot>
        </div>
      </swiper-slide>

      <!-- 分页器 -->
      <div class="swiper-pagination" slot="pagination"></div>
    </swiper>
  </div>
</template>

<script>
import 'swiper/swiper-bundle.min.css';
import { Swiper, SwiperSlide } from 'vue-awesome-swiper'
import SwiperCore, { Pagination, Autoplay } from 'swiper';
SwiperCore.use([Pagination, Autoplay]);

export default {
  components: {
    Swiper,
    SwiperSlide
  },
  props: {
    // 轮播项
    swiperItems: {
      type: Array,
      default: () => []
    },
    // 轮播方向
    direction: {
      type: String,
      default: 'vertical' // horizontal or vertical
    },
    // 自动播放间隔
    delay: {
      type: Number,
      default: 3000
    }
  },
  data() {
    return {
      swiperOptions: {
        direction: this.direction,
        loop: true, // 循环播放
        autoplay: {
          delay: this.delay, // 自动播放间隔
          disableOnInteraction: false // 交互后不停止自动播放
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
          type: 'bullets',
          dynamicBullets: false,
          bulletClass: 'swiper-pagination-bullet',
        },
      }
    }
  },
  computed: {
    swiper() {
      return this.$refs.mySwiper.$swiper // 获取 Swiper 实例
    }
  },
  mounted() {
    // 可以通过实例调用 Swiper 方法
    // this.swiper.slideTo(3, 1000, false)
  }
}
</script>

<style lang="scss" scoped>
.swiper-container {
  width: 100%;
  height: 100%;
}

.swiper-slide-content {
  height: 100%;
  width: 100%;
}

:deep(.swiper-pagination-bullet) {
  background-color: #fff;
  opacity: 0.8;
  width: cw(10);
  height: cw(10);
}

:deep(.swiper-pagination-bullet-active) {
  background-color: #3FC2FF !important;
  opacity: 1;
}
</style>