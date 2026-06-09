<!--
 * @Descripttion:
 * @Author: xianghaifeng
 * @Date: 2025-09-30 16:02:44
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-29 09:48:09
-->
<template>
  <auto-scroll-table :columns="tableColumns" :data-source="tableData">
    <!--使用插槽自定义渲染-->
    <template v-slot:status="{ value }">
      <span :style="{ color: value === '正常' ? 'green' : 'red' }">
        {{ value }}
      </span>
    </template>
  </auto-scroll-table>
</template>

<script>
import AutoScrollTable from '../../components/AutoScrollTable';

export default {
  components: { AutoScrollTable },
  data() {
    return {
      tableColumns: [
        { title: '设备名称', dataIndex: 'name' },
        { title: '状态', dataIndex: 'status' },
        { title: '数值', dataIndex: 'value' },
        { title: '更新时间', dataIndex: 'time' }
      ],
      tableData: Array.from({ length: 20 }, (_, i) => ({
        name: `设备-${i + 1}`,
        status: i % 3 === 0 ? '正常' : '警告',
        value: Math.random().toFixed(2) * 100,
        time: new Date().toLocaleTimeString()
      }))
    }
  }
}
</script>