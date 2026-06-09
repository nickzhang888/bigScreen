<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-17 17:08:08
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-09-30 09:26:46
-->
<template>
  <div>
    <H1>数据大屏</H1>
    <div class="home">
      <div v-for="item in routes" :key="item.path">
        <router-link class="card" v-if="!item.meta?.unPublish" :to="item.path">
          <span class="title">
            {{ item.meta?.title || item.path }}
          </span>
        </router-link>
      </div>
    </div>

  </div>
</template>

<script>
import { routes } from '@/router'
export default {
  name: 'Home',
  data() {
    return {
      routes,
    }
  },
};
</script>

<style scoped lang="scss">
.home {
  width: 100%;
  height: 100%;
  max-height: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 20px;
  overflow: auto;

  .card {
    display: flex;
    flex-direction: column;
    width: 400px;
    border-radius: 8px;
    border: 1px solid #e7e7e7;
    box-shadow: 0 2px 4px rgba(0, 0, 0, .12), 0 0 6px rgba(0, 0, 0, .04);

    .title {
      width: 100%;
      font-size: 22px;
      line-height: 40px;
      text-align: center;
    }
  }
}
</style>
