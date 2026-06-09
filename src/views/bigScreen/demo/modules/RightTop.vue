<!--
 * @Descripttion: 
 * @Author: nick
 * @Date: 2025-09-15 09:02:38
 * @LastEditors: nick
 * @LastEditTime: 2025-10-13 11:45:09
-->
<!--
 * @Descripttion: 
 * @Author: nick
 * @Date: 2025-09-15 09:02:38
 * @LastEditors: nick
 * @LastEditTime: 2025-09-16 09:09:56
-->
<template>
  <div class="wrapper">
    <VideoPlayer :url="videoSrc" playerId="video-player" />
  </div>
</template>

<script>
import VideoPlayer from '../../components/VideoPlayer.vue';
export default {
  components: {
    VideoPlayer
  },
  data() {
    return {
      videoSrc: ''
    };
  },

  methods: {
  }
}
</script>

<style lang="scss" scoped>
.wrapper {
  width: 100%;
  height: 100%;
}
</style>