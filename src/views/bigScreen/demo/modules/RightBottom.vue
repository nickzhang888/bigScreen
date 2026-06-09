<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-15 09:02:38
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-11 15:49:52
-->
<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-15 09:02:38
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-09-16 09:09:56
-->
<template>
  <div class="wrapper">
    <Chart :options="chartOptions" class="chart" />
  </div>
</template>

<script>
import Chart from '../../components/Chart.vue';
import * as echarts from 'echarts';
export default {
  components: {
    Chart
  },
  data() {
    return {

    };
  },

  methods: {
    chartOptions() {
      return {
        grid: {
          top: 10,
          bottom: 0,
          left: 0,
          right: 0
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        // 分类
        legend: {
          data: ['隐患数量', '整改数量'],
          textStyle: {
            color: '#3FC2FF',
            fontSize: this.$cw(12)
          },
          itemWidth: this.$cw(10),
          itemHeight: this.$cw(10),
          itemGap: this.$cw(20),
          top: this.$cw(10),
        },
        xAxis: {
          type: 'category',
          // 设置X轴字体颜色
          axisLabel: {
            color: '#0080ff',
            fontSize: this.$cw(12),
            // 旋转角度
            rotate: -45,
          },
          axisLine: {
            lineStyle: {
              color: '#0080ff'
            }
          },
          data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
        },
        yAxis: {
          type: 'value',
          // 设置Y轴字体颜色
          axisLabel: {
            color: '#0080ff',
            fontSize: this.$cw(12)
          },
          // 设置Y轴轴线颜色
          axisLine: {
            show: true,
            lineStyle: {
              color: '#0080ff'
            }
          },
          // 不显示分割线
          splitLine: {
            show: false
          }
        },
        series: [
          {
            name: '隐患数量',
            data: [50, 60, 80, 20, 42, 60, 23, 55, 86, 76, 10, 33], // 模拟数据，可根据实际情况修改
            type: 'line',
            // 设置单个柱子宽度
            barWidth: this.$cw(10),
            itemStyle: {
              color: new echarts.graphic.LinearGradient(
                0, 0, 0, 1,
                [
                  { offset: 0, color: '#00bfff' },
                  { offset: 1, color: '#0080ff' }
                ]
              ) // 柱状图颜色，设置为渐变色，与图中蓝色风格匹配
            }
          }
        ],
      };
    }
  }
}
</script>

<style lang="scss" scoped>
.wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: ch(10);

  .chart {
    flex: 1;
  }
}
</style>