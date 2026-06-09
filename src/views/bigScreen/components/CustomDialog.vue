<template>
  <transition name="dialog-fade">
    <div
      v-if="visible"
      class="custom-dialog-overlay"
      @click.self="handleOverlayClick"
    >
      <div class="custom-dialog" :style="dialogStyle" @click.stop>
        <!-- 边框装饰 -->
        <div class="custom-border">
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
        <div class="custom-dialog-header">
          <slot name="header">
            <h3 class="dialog-title">{{ title }}</h3>
          </slot>
          <button
            v-if="showClose"
            class="dialog-close-btn"
            @click="handleCancel"
            aria-label="关闭弹窗"
          >
            <span class="close-line"></span>
            <span class="close-line"></span>
          </button>
        </div>

        <!-- 弹窗内容 -->
        <div class="custom-dialog-body">
          <slot>{{ content }}</slot>
        </div>

        <!-- 弹窗底部操作区 -->
        <div class="custom-dialog-footer">
          <slot name="footer">
            <button class="btn btn-cancel" @click="handleCancel">
              {{ cancelText }}
            </button>
            <button class="btn btn-confirm" @click="handleConfirm">
              {{ confirmText }}
            </button>
          </slot>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: "CustomDialog",
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "",
    },
    content: {
      type: String,
      default: "",
    },
    width: {
      type: [String, Number],
      default: "50%",
    },
    height: {
      type: [String, Number],
      default: "auto",
    },
    closable: {
      type: Boolean,
      default: true,
    },
    closeOnClickOverlay: {
      type: Boolean,
      default: false,
    },
    showClose: {
      type: Boolean,
      default: true,
    },
    confirmText: {
      type: String,
      default: "确 定",
    },
    cancelText: {
      type: String,
      default: "取 消",
    },
    confirmLoading: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    dialogStyle() {
      return {
        width: typeof this.width === "number" ? this.width + "px" : this.width,
        height:
          typeof this.height === "number" ? this.height + "px" : this.height,
      };
    },
  },
  methods: {
    handleConfirm() {
      this.$emit("confirm");
    },
    handleCancel() {
      if (!this.closable) return;
      this.$emit("update:visible", false);
      this.$emit("cancel");
    },
    handleOverlayClick() {
      if (this.closeOnClickOverlay) {
        this.handleCancel();
      }
    },
    handleEscape(event) {
      if (event.key === "Escape" && this.closable) {
        this.handleCancel();
      }
    },
  },
  watch: {
    visible(val) {
      if (val) {
        document.addEventListener("keydown", this.handleEscape);
        this.$emit("open");
      } else {
        document.removeEventListener("keydown", this.handleEscape);
      }
    },
  },
  destroyed() {
    document.removeEventListener("keydown", this.handleEscape);
  },
};
</script>

<style scoped lang="scss">
.custom-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  animation: fadeIn 0.3s ease-out;
}

.custom-dialog {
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

/* 边框装饰 */
.custom-border {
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

/* 头部 */
.custom-dialog-header {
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

/* 关闭按钮 */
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

  // &:hover .close-line {
  //   background: #ff4d4f;
  //   transform: scale(1.1);
  // }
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

/* 内容区 */
.custom-dialog-body {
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

/* 底部按钮区 */
.custom-dialog-footer {
  padding: 15px 25px;
  border-top: 1px solid rgba(0, 195, 255, 0.2);
  background: rgba(0, 0, 0, 0.2);
  text-align: right;
  z-index: 2;
  display: flex;
  justify-content: flex-end;
  gap: 15px;
}

.btn {
  min-width: 80px;
  height: 36px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s ease;
  letter-spacing: 2px;

  &.btn-cancel {
    background: rgba(255, 255, 255, 0.08);
    color: #8cc8ff;
    border: 1px solid rgba(0, 195, 255, 0.3);

    &:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(0, 195, 255, 0.6);
      color: #fff;
    }
  }

  &.btn-confirm {
    background: linear-gradient(135deg, #0080ff, #00c3ff);
    color: #fff;
    box-shadow: 0 0 10px rgba(0, 195, 255, 0.3);

    &:hover {
      box-shadow: 0 0 20px rgba(0, 195, 255, 0.5);
      transform: translateY(-1px);
    }

    &:active {
      transform: translateY(0);
    }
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
/* 动画 */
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
@keyframes fadeOut {
  from {
    opacity: 1;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(0.95);
  }
}

.dialog-fade-enter-active {
  animation: fadeIn 0.25s ease-out;
}
.dialog-fade-leave-active {
  animation: fadeOut 0.15s ease-in;
}
</style>
