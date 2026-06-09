<template>
  <transition name="dialog-fade">
    <div v-if="visible" class="sci-fi-dialog-overlay" @click.self="handleOverlayClick">
      <div class="sci-fi-dialog" :style="dialogStyle" @click.stop>
        <!-- 边框装饰 -->
        <div class="sci-fi-border">
          <div class="border-top"></div>
          <div class="border-right"></div>
          <div class="border-bottom"></div>
          <div class="border-left"></div>
          <div class="corner corner-tl"></div>
          <div class="corner corner-tr"></div>
          <div class="corner corner-br"></div>
          <div class="corner corner-bl"></div>
        </div>

        <!-- 弹窗头部 -->
        <div class="sci-fi-dialog-header">
          <slot name="header">
            <h3 class="dialog-title">{{ title }}</h3>
          </slot>
          <button class="dialog-close-btn" @click="closeDialog" aria-label="关闭弹窗">
            <span class="close-line"></span>
            <span class="close-line"></span>
          </button>
        </div>

        <!-- 弹窗内容 -->
        <div class="sci-fi-dialog-body">
          <slot>{{ content }}</slot>
        </div>

        <!-- 弹窗底部操作区 -->
        <div class="sci-fi-dialog-footer" v-if="$slots.footer">
          <slot name="footer"></slot>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'SciFiDialog',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    content: {
      type: String,
      default: ''
    },
    width: {
      type: [String, Number],
      default: '50%'
    },
    height: {
      type: [String, Number],
      default: 'auto'
    },
    closable: {
      type: Boolean,
      default: true
    },
    closeOnClickOverlay: {
      type: Boolean,
      default: true
    },
    showClose: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    dialogStyle() {
      return {
        width: typeof this.width === 'number' ? this.width + 'px' : this.width,
        height: typeof this.height === 'number' ? this.height + 'px' : this.height
      };
    }
  },
  methods: {
    closeDialog() {
      if (this.closable) {
        this.$emit('update:visible', false);
        this.$emit('close');
      }
    },
    handleOverlayClick() {
      if (this.closeOnClickOverlay) {
        this.closeDialog();
      }
    },
    handleEscape(event) {
      if (event.key === 'Escape' && this.closable) {
        this.closeDialog();
      }
    }
  },
  watch: {
    visible(val) {
      if (val) {
        document.addEventListener('keydown', this.handleEscape);
      } else {
        document.removeEventListener('keydown', this.handleEscape);
      }
    }
  },
  destroyed() {
    document.removeEventListener('keydown', this.handleEscape);
  }
};
</script>

<style scoped lang="scss">
.sci-fi-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease-out;
}

.sci-fi-dialog {
  position: relative;
  background: rgba(10, 15, 30, 0.95);
  border-radius: 8px;
  overflow: hidden;
  min-width: 400px;
  max-width: 90vw;
  max-height: 90vh;
  box-shadow: 0 0 30px rgba(0, 195, 255, 0.3);
  border: 1px solid rgba(0, 195, 255, 0.2);
}

.sci-fi-border {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;

  .border-top,
  .border-bottom {
    position: absolute;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00c3ff, transparent);
  }

  .border-top {
    top: 0;
    animation: scanTop 3s infinite linear;
  }

  .border-bottom {
    bottom: 0;
    animation: scanBottom 3s infinite linear;
  }

  .border-left,
  .border-right {
    position: absolute;
    top: 0;
    height: 100%;
    width: 2px;
    background: linear-gradient(180deg, transparent, #00c3ff, transparent);
  }

  .border-left {
    left: 0;
    animation: scanLeft 3s infinite linear;
  }

  .border-right {
    right: 0;
    animation: scanRight 3s infinite linear;
  }

  .corner {
    position: absolute;
    width: 12px;
    height: 12px;
    border: 2px solid #00c3ff;
  }

  .corner-tl {
    top: 0;
    left: 0;
    border-right: none;
    border-bottom: none;
  }

  .corner-tr {
    top: 0;
    right: 0;
    border-left: none;
    border-bottom: none;
  }

  .corner-br {
    bottom: 0;
    right: 0;
    border-left: none;
    border-top: none;
  }

  .corner-bl {
    bottom: 0;
    left: 0;
    border-right: none;
    border-top: none;
  }
}

.sci-fi-dialog-header {
  position: relative;
  padding: 20px 60px 20px 25px;
  border-bottom: 1px solid rgba(0, 195, 255, 0.2);
  background: linear-gradient(to right, rgba(0, 195, 255, 0.1), transparent);
  z-index: 2;
}

.dialog-title {
  margin: 0;
  font-size: 18px;
  font-weight: 500;
  color: #00c3ff;
  text-shadow: 0 0 10px rgba(0, 195, 255, 0.5);
}

.dialog-close-btn {
  position: absolute;
  top: 50%;
  right: 20px;
  transform: translateY(-50%);
  width: 30px;
  height: 30px;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;

  &:hover .close-line {
    background: #ff4d4f;
    transform: scale(1.1);
  }
}

.close-line {
  position: absolute;
  width: 16px;
  height: 2px;
  background: #00c3ff;
  transition: all 0.3s ease;

  &:first-child {
    transform: rotate(45deg);
  }

  &:last-child {
    transform: rotate(-45deg);
  }
}

.sci-fi-dialog-body {
  padding: 25px;
  max-height: 60vh;
  overflow-y: auto;
  color: #e6f7ff;
  line-height: 1.6;
  z-index: 2;

  ::v-deep p {
    margin: 10px 0;
    color: #e6f7ff;
  }

  ::v-deep strong {
    color: #00c3ff;
  }
}

.sci-fi-dialog-footer {
  padding: 15px 25px;
  border-top: 1px solid rgba(0, 195, 255, 0.2);
  background: rgba(0, 0, 0, 0.2);
  text-align: right;
  z-index: 2;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes scanTop {
  0% {
    background-position: -200% 0;
  }

  100% {
    background-position: 200% 0;
  }
}

@keyframes scanBottom {
  0% {
    background-position: 200% 0;
  }

  100% {
    background-position: -200% 0;
  }
}

@keyframes scanLeft {
  0% {
    background-position: 0 -200%;
  }

  100% {
    background-position: 0 200%;
  }
}

@keyframes scanRight {
  0% {
    background-position: 0 200%;
  }

  100% {
    background-position: 0 -200%;
  }
}

.dialog-fade-enter-active {
  animation: fadeIn 0.3s;
}

.dialog-fade-leave-active {
  animation: fadeIn 0.3s reverse;
}
</style>