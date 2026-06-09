<template>
  <div>
    <el-button type="primary" @click="handleClick">打开弹窗</el-button>
    <CustomDialog :visible.sync="dialogVisible" :title="dialogTitle" :closable="true" width="500px" v-load:ring="{
      visible: loading,
      text: '你是个猪头',
      background: 'rgba(0,0,0,0.3)',
    }">
      <div>
        <div>11111</div>
      </div>
    </CustomDialog>
  </div>
</template>

<script>
import CustomDialog from "../components/CustomDialog.vue";
import CustomLoading from "../components/CustomLoading.vue";

export default {
  components: {
    CustomDialog,
    CustomLoading,
  },
  data() {
    return {
      dialogVisible: false,
      dialogTitle: "大屏示例8",
      dialogContent: "这是一段信息",
      loading: false,
    };
  },
  mounted() { },
  methods: {
    handleClick() {
      this.loading = true;
      this.dialogVisible = true;
      setTimeout(() => {
        this.loading = false;
      }, 30000);
    },
  },
};
</script>