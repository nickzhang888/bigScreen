<template>
  <div
    v-if="loading"
    class="card-loading"
    :class="{ 'card-loading--fullscreen': fullscreen }"
    :style="overlayBackground ? { background: overlayBackground } : {}"
  >
    <slot v-if="$slots.default"></slot>
    <div v-else class="loading-inner">
      <!-- 默认：旋转圆环 -->
      <div v-if="type === 'spinner'" class="spinner-ring"></div>

      <!-- 科技光环 -->
      <div v-if="type === 'ring'" class="spinner-halo">
        <div class="halo-ring">
          <div
            class="halo-dot"
            v-for="i in 12"
            :key="i"
            :style="{ transform: 'rotate(' + (i - 1) * 30 + 'deg)' }"
          >
            <span :style="{ animationDelay: (i - 1) * 0.083 + 's' }"></span>
          </div>
        </div>
      </div>

      <!-- 脉冲点阵 -->
      <div v-if="type === 'dots'" class="spinner-dots">
        <span
          v-for="i in 5"
          :key="i"
          :style="{ animationDelay: (i - 1) * 0.15 + 's' }"
        ></span>
      </div>

      <!-- 数据扫描线 -->
      <div v-if="type === 'scan'" class="spinner-scan">
        <div class="scan-bar"></div>
        <div class="scan-track"></div>
      </div>

      <div class="loading-text">{{ text }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "CustomLoading",
  props: {
    loading: {
      type: Boolean,
      default: false,
    },
    text: {
      type: String,
      default: "加载中...",
    },
    type: {
      type: String,
      default: "spinner",
      validator: (v) => ["spinner", "ring", "dots", "scan"].includes(v),
    },
    fullscreen: {
      type: Boolean,
      default: false,
    },
    overlayBackground: {
      type: String,
      default: "",
    },
  },
};
</script>

<style scoped lang="scss">
.card-loading {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(5, 24, 58, 0.6);

  &--fullscreen {
    position: fixed;
    z-index: 9999;
  }
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 999;

  .loading-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
}

.loading-text {
  color: #00ffff;
  font-size: font-cw(14);
  margin-top: ch(12);
}

/* === spinner：旋转圆环（原版） === */
.spinner-ring {
  width: cw(30);
  height: cw(30);
  border: 2px solid rgba(0, 255, 255, 0.2);
  border-top-color: #00ffff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* === ring：科技光环 === */
.spinner-halo {
  width: cw(50);
  height: cw(50);
  position: relative;

  .halo-ring {
    width: 100%;
    height: 100%;
    position: relative;
    animation: spin 3s linear infinite;
  }

  .halo-dot {
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 0;

    span {
      display: block;
      width: cw(4);
      height: cw(4);
      background: #00ffff;
      border-radius: 50%;
      position: absolute;
      top: 0;
      left: 50%;
      margin-left: cw(-2);
      opacity: 0;
      animation: haloPulse 1.2s ease-in-out infinite;
    }
  }
}

/* === dots：脉冲点阵 === */
.spinner-dots {
  display: flex;
  gap: cw(6);

  span {
    width: cw(8);
    height: cw(8);
    background: #00ffff;
    border-radius: 50%;
    animation: dotPulse 1.2s ease-in-out infinite;
    box-shadow: 0 0 cw(6) rgba(0, 255, 255, 0.5);
  }
}

/* === scan：数据扫描线 === */
.spinner-scan {
  width: cw(60);
  height: cw(3);
  position: relative;

  .scan-track {
    width: 100%;
    height: 100%;
    background: rgba(0, 255, 255, 0.15);
    border-radius: cw(2);
    overflow: hidden;
  }

  .scan-bar {
    position: absolute;
    top: cw(-3);
    width: cw(12);
    height: cw(9);
    background: linear-gradient(90deg, transparent, #00ffff, transparent);
    border-radius: cw(2);
    animation: scanSlide 1.5s ease-in-out infinite;
    box-shadow: 0 0 cw(8) rgba(0, 255, 255, 0.6);
  }
}

/* === 关键帧 === */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes haloPulse {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.5);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes dotPulse {
  0%,
  100% {
    transform: scale(0.4);
    opacity: 0.3;
  }
  50% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes scanSlide {
  0% {
    left: -20%;
  }
  100% {
    left: 100%;
  }
}
</style>
