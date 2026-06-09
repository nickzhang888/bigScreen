<!--
 * @Description: 统一卡片组件，支持多种样式变体
 * @Author: xianghaifeng
 * @Date: 2025-09-11 16:40:22
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2026-03-24 10:55:35
-->
<template>
  <div :class="['bs-card-wrapper', `bs-card-wrapper--${variant}`]">
    <!-- 标题在外部（NewCard 样式） -->
    <div
      v-if="variant === 'new' && showTitle"
      class="bs-card-title bs-card-title--outer"
      @click="handleClick"
    >
      <span class="title-text">{{ title }}</span>
      <slot name="title"></slot>
    </div>

    <div class="bs-card" :class="[`bs-card--${variant}`]" :style="cardStyle">
      <!-- 四角装饰 -->
      <template v-if="showCorner">
        <div class="bs-corner bs-corner--top-left" :style="cornerStyle"></div>
        <div class="bs-corner bs-corner--top-right" :style="cornerStyle"></div>
        <div
          class="bs-corner bs-corner--bottom-left"
          :style="cornerStyle"
        ></div>
        <div
          class="bs-corner bs-corner--bottom-right"
          :style="cornerStyle"
        ></div>
      </template>

      <div class="bs-card-container">
        <!-- 标题在内部（Card 样式） -->
        <div
          v-if="variant === 'default' && showTitle"
          class="bs-card-title bs-card-title--inner"
        >
          <img v-if="titleIcon" class="title-icon" :src="titleIcon" alt="" />
          <span>{{ title }}</span>
        </div>

        <!-- 内容区域 -->
        <div class="bs-card-content" v-load="loading">
          <slot></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import iconImg from "@/assets/images/icon.png";
/**
 * 卡片组件
 * @displayName Card
 * @description 通用卡片容器组件，支持多种样式变体
 *
 * @example
 * <Card title="标题" variant="default">
 *   内容
 * </Card>
 *
 * <Card title="标题" variant="new">
 *   <template #title>自定义标题</template>
 *   内容
 * </Card>
 */

export default {
  name: "Card",

  props: {
    /**
     * 卡片标题
     */
    title: {
      type: String,
      default: "",
    },

    /**
     * 是否显示标题
     */
    showTitle: {
      type: Boolean,
      default: true,
    },

    /**
     * 样式变体
     * @values default, new
     */
    variant: {
      type: String,
      default: "default",
      validator: (v) => ["default", "new"].includes(v),
    },

    /**
     * 是否显示四角装饰
     */
    showCorner: {
      type: Boolean,
      default: true,
    },

    /**
     * 边角颜色
     */
    cornerColor: {
      type: String,
      default: "#05EFFC",
    },

    /**
     * 边角大小
     */
    cornerSize: {
      type: String,
      default: "0.75vw",
    },

    /**
     * 边框颜色
     */
    borderColor: {
      type: String,
      default: "rgba(29, 168, 236, 0.5)",
    },

    /**
     * 背景颜色/渐变
     */
    backgroundColor: {
      type: String,
      default: "",
    },

    /**
     * 标题图标（仅 default 变体）
     */
    titleIcon: {
      type: String,
      default: iconImg,
    },

    // 新增：loading 控制加载状态
    loading: {
      type: Boolean,
      default: false,
    },
  },

  computed: {
    cardStyle() {
      const style = {
        "--corner-color": this.cornerColor,
        "--corner-size": this.cornerSize,
        borderColor: this.borderColor,
      };

      // 根据变体设置默认背景
      if (this.backgroundColor) {
        style.background = this.backgroundColor;
      } else if (this.variant === "new") {
        style.background =
          "linear-gradient(180deg, rgba(5, 24, 58, 0.9) 0%, rgba(4, 11, 52, 0.9) 100%)";
      } else {
        style.background = "rgba(11, 28, 39, 0.9)";
      }

      return style;
    },

    cornerStyle() {
      return {
        borderColor: this.cornerColor,
      };
    },
  },
  methods: {
    handleClick() {
      this.$emit("click");
    },
  },
};
</script>

<style lang="scss" scoped>
.dark-select {
  ::v-deep {
    .el-input__inner {
      background: rgba(5, 24, 58, 0.8);
      border: 1px solid rgba(29, 168, 236, 0.4);
      color: #00ffff;
      font-size: font-cw(13);
      height: ch(28);
      line-height: ch(28);
      border-radius: ch(4);
      padding-left: cw(10);
      padding-right: cw(25);
    }
    .el-input__suffix {
      right: cw(5);
      .el-select__caret {
        color: #00ffff;
        font-size: font-cw(12);
      }
    }
    .el-input__inner:hover,
    .el-input__inner:focus {
      border-color: rgba(29, 168, 236, 0.8);
    }
  }
}
// 使用带前缀的类名避免冲突
.bs-card-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  // min-height: 0;
  box-sizing: border-box;

  // 标题样式
  .bs-card-title {
    color: #fff;
    cursor: pointer;

    &--outer {
      height: ch(40);
      line-height: ch(40);
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: url("@/assets/images/title-bg.png") no-repeat;
      background-size: contain;
      background-position: left center;
      padding-left: cw(46);
      margin-bottom: ch(10);
      z-index: 1;

      .title-text {
        font-size: font-cw(20);
        font-weight: 700;
      }
    }

    &--inner {
      font-size: font-cw(20);
      font-weight: 700;
      height: ch(40);
      line-height: ch(40);
      padding: 0 cw(10);
      display: flex;
      align-items: center;

      .title-icon {
        width: cw(24);
        height: ch(20);
        margin-right: cw(10);
      }
    }
  }
}

.bs-card {
  position: relative;
  margin: 1px;
  color: #fff;
  overflow: visible;
  border: 1px solid;
  flex: 1;
  min-height: 0;

  // Loading 样式（科技风）
  .card-loading {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(5, 24, 58, 0.6);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 999;

    .loading-spinner {
      width: cw(30);
      height: cw(30);
      border: 2px solid rgba(0, 255, 255, 0.2);
      border-top-color: #00ffff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: ch(10);
    }

    .loading-text {
      color: #00ffff;
      font-size: font-cw(14);
    }
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  // 四角装饰
  .bs-corner {
    position: absolute;
    width: var(--corner-size);
    height: var(--corner-size);
    border: 1px solid var(--corner-color);

    &--top-left {
      top: -1px;
      left: -1px;
      border-right: none;
      border-bottom: none;
    }

    &--top-right {
      top: -1px;
      right: -1px;
      border-left: none;
      border-bottom: none;
    }

    &--bottom-left {
      bottom: -1px;
      left: -1px;
      border-right: none;
      border-top: none;
    }

    &--bottom-right {
      bottom: -1px;
      right: -1px;
      border-left: none;
      border-top: none;
    }
  }

  // default 变体
  &--default {
    flex: 1 1 100%;
    width: calc(100% - 2px);
    box-shadow: inset 0px 0px cw(20) rgba(7, 62, 132, 0.5);
  }

  // new 变体
  &--new {
    flex: 1 1 100%;
    width: 100%;
  }

  .bs-card-container {
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .bs-card-content {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: cw(10);
  }
}
</style>
<style lang="scss">
.dark-select-popper {
  background: rgba(5, 24, 58, 0.95) !important;
  border: 1px solid rgba(29, 168, 236, 0.4) !important;
  border-radius: 4px;

  .el-select-dropdown__item {
    color: rgba(255, 255, 255, 0.8);
    font-size: 13px;
  }
  .el-select-dropdown__item:hover,
  .el-select-dropdown__item.hover {
    background: rgba(29, 168, 236, 0.2) !important;
    color: #00ffff;
  }
  .el-select-dropdown__item.selected {
    color: #00ffff;
    font-weight: 700;
  }
  .popper__arrow {
    border-bottom-color: rgba(5, 24, 58, 0.95) !important;
    &::after {
      border-bottom-color: rgba(5, 24, 58, 0.95) !important;
    }
  }
}
</style>