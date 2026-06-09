<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-30 10:19:51
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-09-30 15:01:55
-->
<template>
  <div class="wrapper">
    <CustomSwiper :swiperItems="swiperItems">
      <template #default="{ item }">
        <div class="swiper-slide-content">
          <img :src="item.img" alt="" class="swiper-slide-content-img">
          <div class="swiper-slide-content-text">
            <div class="swiper-slide-content-text-title">{{ item.title }}</div>
            <div class="swiper-slide-content-text-desc">{{ item.desc }}</div>
          </div>
        </div>
      </template>
    </CustomSwiper>
  </div>
</template>

<script>
import CustomSwiper from '../../components/CustomSwiper.vue';

export default {
  components: {
    CustomSwiper
  },
  data() {
    return {
      swiperItems: [{
        title: '这是标题1',
        desc: '这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊',
        img: "https://img.js.design/assets/img/65a6420445ba5be6d70635d5.png#c1d03497a59adb85dd449bd9d83420ae"
      },
      {
        title: '这是标题2',
        desc: '这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊',
        img: "https://img.js.design/assets/img/65a6420445ba5be6d70635d5.png#c1d03497a59adb85dd449bd9d83420ae"
      },
      {
        title: '这是标题3',
        desc: '这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊这是内容啊',
        img: "https://img.js.design/assets/img/65a6420445ba5be6d70635d5.png#c1d03497a59adb85dd449bd9d83420ae"
      }
      ],
    }
  },
}
</script>

<style lang="scss" scoped>
.wrapper {
  height: 100%;
  width: 100%;
}

.swiper-slide-content {
  padding-top: 1px;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.swiper-slide-content-img {
  height: ch(200);
  width: 100%;
  border-radius: 4px;
}

.swiper-slide-content-text {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.swiper-slide-content-text-title {
  font-size: cw(16);
  font-weight: 700;
}

.swiper-slide-content-text-desc {
  font-size: cw(14);
  line-height: cw(18);
  // 多行文本溢出显示省略号
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
}
</style>