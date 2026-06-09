<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-28 17:04:30
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-13 11:38:30
-->
<template>
  <div :id="playerId" :style="{ width, height, background: '#000' }"></div>
</template>

<script>
import Player from "xgplayer";
import FlvPlugin from "xgplayer-flv";
import 'xgplayer/dist/index.min.css';

export default {
  props: {
    // 视频地址
    url: {
      type: String,
      required: true
    },
    // 是否直播流
    isLive: {
      type: Boolean,
      default: false
    },
    // 是否自动播放
    autoplay: {
      type: Boolean,
      default: true
    },
    // 视频宽度
    width: {
      type: String,
      default: '100%'
    },
    // 视频高度
    height: {
      type: String,
      default: '100%'
    },
    // 视频播放器ID
    playerId: {
      type: String,
      default: 'video-player'
    }
  },
  data() {
    return {
      player: null
    }
  },
  mounted() {
    this.initPlayer()
  },
  beforeDestroy() {
    this.player && this.player.destroy(false)
  },
  methods: {
    initPlayer() {
      this.player = new Player({
        id: this.playerId,
        url: this.url,
        isLive: this.isLive,
        plugins: [FlvPlugin],
        playsinline: true,
        autoplay: this.autoplay,
        width: this.width,
        height: this.height,
        crossOrigin: 'anonymous',
        css: {
          // 自定义样式...
        }
      })
    }
  },
  watch: {
    url(newVal) {
      if (!newVal) return
      this.player && this.player.destroy(false)
      this.initPlayer()
    }
  }
}
</script>