<template>
  <div class="matrix-container">
    <div class="matrix-body">
      <div v-for="(row, rowIndex) in tableData" :key="rowIndex" class="matrix-row">
        <div class="row-header" :style="{ color: row.color || '#fff' }">
          {{ row.label }}
        </div>

        <div class="row-cells">
          <div v-for="(val, colIndex) in row.values" :key="colIndex" class="cell-item"
            :class="{ 'last-col': colIndex === row.values.length - 1 }">
            <span :style="{ color: row.color || '#fff' }">
              {{ formatValue(val) }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="matrix-footer">
      <div class="footer-placeholder"></div>

      <div class="footer-labels">
        <div v-for="(col, index) in columns" :key="index" class="matrix-label-item">
          <span class="rotated-text">{{ col }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'StatusMatrix',
  props: {
    // 列名数组 (底部的公司名)
    columns: {
      type: Array,
      default: () => []
    },
    /**
     * 行数据数组，结构如下：
     * [
     * { 
     * label: '待确认', 
     * color: '#9faab6', 
     * values: [2, 1, 3, 1, 1, 0, 2]  // 对应每一列的数值
     * },
     * ...
     * ]
     */
    tableData: {
      type: Array,
      default: () => []
    }
  },
  methods: {
    // 格式化数值：如果是 0 或 null，显示 '-'
    formatValue(val) {
      if (val === 0 || val === '0' || val === null || val === undefined) {
        return '-';
      }
      return val;
    }
  }
}
</script>

<style scoped>
/* 外层容器 */
.matrix-container {
  background-color: #03061a;
  /* 深黑蓝背景 */
  /* border-radius: 10px; */
  /* 底部留足空间给旋转文字 */
  width: 100%;
  /* box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5); */
  font-family: "Microsoft YaHei", sans-serif;
  box-sizing: border-box;
}

/* --- 表格主体 --- */
.matrix-body {
  border: 1px solid rgba(30, 60, 110, 0.3);
  /* 外边框微弱 */
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.02);
}

.matrix-row {
  display: flex;
  height: 50px;
  /* 行高 */
  align-items: center;
  border-bottom: 1px solid rgba(40, 80, 160, 0.2);
  /* 行分割线 */
}

.matrix-row:last-child {
  border-bottom: none;
}

/* 行标题 (左侧) */
.row-header {
  width: 80px;
  /* 左侧固定宽度 */
  flex-shrink: 0;
  text-align: center;
  font-size: 14px;
  font-weight: bold;
  border-right: 1px solid rgba(40, 80, 160, 0.2);
}

/* 数据区域容器 */
.row-cells {
  flex: 1;
  /* 占满剩余空间 */
  display: flex;
  height: 100%;
}

/* 单个单元格 */
.cell-item {
  flex: 1;
  /* 所有列宽均分 */
  display: flex;
  align-items: center;
  justify-content: center;
  border-right: 1px solid rgba(40, 80, 160, 0.2);
  /* 竖向分割线 */
  font-size: 16px;
}

.cell-item.last-col {
  border-right: none;
}

/* --- 底部表头 --- */
.matrix-footer {
  display: flex;
  /* margin-top: 10px; */
}

.footer-placeholder {
  width: 80px;
  /* 必须与 row-header 宽度一致 */
  flex-shrink: 0;
}

.footer-labels {
  flex: 1;
  display: flex;
}

.matrix-label-item {
  flex: 1;
  /* 必须与 cell-item 宽度一致 */
  display: flex;
  justify-content: center;
  /* 这里的居中是相对于列宽的中心点 */
  position: relative;
}

.rotated-text {
  display: block;
  color: #fff;
  font-size: font-cw(14);
  white-space: nowrap;
  /* 核心：旋转与定位 */
  transform: rotate(45deg);
  transform-origin: left top;
  position: absolute;
  left: 50%;
  /* 从列中心开始 */
  top: ch(10);
  text-align: left;
}
</style>