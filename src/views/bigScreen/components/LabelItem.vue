<!--
 * @Description: 统一标签项组件，支持多种布局
 * @Author: xianghaifeng
 * @Date: 2025-09-19 15:31:55
 * @LastEditors: Claude
 * @LastEditTime: 2025-03-24
-->
<template>
  <div
    :class="['bs-label-item', `bs-label-item--${direction}`]"
    :style="itemStyle"
  >
    <!-- 标题区域 -->
    <div class="bs-label-titles">
      <div class="bs-label-title" :style="{ textAlign: labelFloat }">{{ title }}</div>
      <div v-if="secondTitle" class="bs-label-title" :style="{ textAlign: labelFloat }">
        {{ secondTitle }}
      </div>
    </div>

    <!-- 内容区域 -->
    <div class="bs-label-content-wrap">
      <div class="bs-label-content">
        {{ content }}
        <span v-if="unit" class="bs-label-unit">{{ unit }}</span>
      </div>
      <img
        v-if="showImage"
        :src="imageSrc"
        alt=""
        class="bs-label-image"
        :style="imageStyle"
      >
    </div>
  </div>
</template>

<script>
/**
 * 标签项组件
 * @displayName LabelItem
 * @description 用于展示标签和数值的组件，支持横向和纵向布局
 *
 * @example
 * <LabelItem title="标题" content="123" unit="个" />
 *
 * <LabelItem
 *   title="标题"
 *   secondTitle="副标题"
 *   content="456"
 *   direction="vertical"
 *   :showImage="true"
 * />
 */

import blockImg from '@/assets/images/block.png'

export default {
  name: 'LabelItem',

  props: {
    /**
     * 主标题
     */
    title: {
      type: String,
      default: ''
    },

    /**
     * 副标题
     */
    secondTitle: {
      type: String,
      default: ''
    },

    /**
     * 内容/数值
     */
    content: {
      type: [String, Number],
      default: ''
    },

    /**
     * 单位
     */
    unit: {
      type: String,
      default: ''
    },

    /**
     * 布局方向
     * @values horizontal, vertical
     */
    direction: {
      type: String,
      default: 'horizontal',
      validator: (v) => ['horizontal', 'vertical'].includes(v)
    },

    /**
     * 数值颜色（支持渐变）
     */
    numberColor: {
      type: String,
      default: 'linear-gradient(180deg, #1994E0 38.49%, #19DAE0 100%)'
    },

    /**
     * 数值字体大小
     */
    numberSize: {
      type: String,
      default: '2.5vw'
    },

    /**
     * 标签字体大小
     */
    labelSize: {
      type: String,
      default: '1vw'
    },

    /**
     * 标签对齐方式
     */
    labelFloat: {
      type: String,
      default: 'left',
      validator: (v) => ['left', 'center', 'right'].includes(v)
    },

    /**
     * 是否显示图片
     */
    showImage: {
      type: Boolean,
      default: false
    },

    /**
     * 图片地址
     */
    imageSrc: {
      type: String,
      default: blockImg
    },

    /**
     * 图片样式
     */
    imageStyle: {
      type: Object,
      default: () => ({
        width: '6.875vw',
        height: '5.1vw'
      })
    }
  },

  computed: {
    itemStyle() {
      return {
        '--number-color': this.numberColor,
        '--number-size': this.numberSize,
        '--label-size': this.labelSize
      }
    }
  }
}
</script>

<style lang="scss" scoped>
// 使用带前缀的类名避免冲突
.bs-label-item {
  width: 100%;
  height: 100%;
  color: #fff;

  // 横向布局（默认）
  &--horizontal {
    display: flex;
    justify-content: space-around;
    align-items: center;
    flex-direction: row;

    .bs-label-titles {
      width: 50%;
    }

    .bs-label-content-wrap {
      flex-direction: row;
      margin-left: cw(10);
    }
  }

  // 纵向布局
  &--vertical {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    .bs-label-titles {
      text-align: center;
    }

    .bs-label-content-wrap {
      flex-direction: column;
      align-items: center;
      margin-left: 0;
    }
  }

  .bs-label-titles {
    .bs-label-title {
      font-size: var(--label-size);
      color: #fff;
      text-align: left;
    }
  }

  .bs-label-content-wrap {
    display: flex;
    align-items: center;
  }

  .bs-label-content {
    font-size: var(--number-size);
    font-weight: 700;
    background: var(--number-color);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    position: relative;
    display: inline-block;
  }

  .bs-label-unit {
    font-size: font-cw(18);
    color: #1994e0;
  }

  .bs-label-image {
    margin-top: ch(10);
  }
}
</style>
