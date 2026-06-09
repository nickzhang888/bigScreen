<!--
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-15 09:02:38
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-11 16:07:36
-->
<template>
  <div class="wrapper">
    <div class="contents">
      <el-row class="row">
        <el-col :span="8" style="height: 100%">
          <div class="item border-right">
            <LabelItem
              title="隐患数量"
              labelFloat="right"
              :content="deptEvaluation.hiddenDangerNum"
              unit="个"
              numberSize="1.25vw"
              labelSize="0.75vw"
            ></LabelItem>
          </div>
        </el-col>
        <el-col :span="8" style="height: 100%">
          <div class="item border-right">
            <LabelItem
              title="已验收"
              labelFloat="right"
              :content="deptEvaluation.hiddenDangerCheckNum"
              unit="个"
              numberSize="1.25vw"
              labelSize="0.75vw"
              numberColor="#FF8D1A"
            ></LabelItem>
          </div>
        </el-col>
        <el-col :span="8" style="height: 100%">
          <div class="item">
            <LabelItem
              title="整改率"
              labelFloat="right"
              :content="deptEvaluation.hiddenDangerRectifyRate"
              unit="%"
              numberSize="1.2vw"
              labelSize="0.75vw"
              numberColor="#FF8D1A"
            ></LabelItem>
          </div>
        </el-col>
      </el-row>
      <div class="divider"></div>
      <el-row class="row">
        <el-col :span="12" style="height: 100%">
          <div class="item border-right">
            <LabelItem
              title="一般隐患数"
              labelFloat="right"
              :content="deptEvaluation.generalHiddenDangerNum"
              unit="个"
              numberSize="1.25vw"
              labelSize="0.75vw"
              numberColor="#FF8D1A"
            ></LabelItem>
          </div>
        </el-col>
        <el-col :span="12" style="height: 100%">
          <div class="item">
            <LabelItem
              title="重大隐患数"
              labelFloat="right"
              :content="deptEvaluation.majorHiddenDangerNum"
              unit="个"
              numberSize="1.25vw"
              labelSize="0.75vw"
              numberColor="#FF8D1A"
            ></LabelItem>
          </div>
        </el-col>
      </el-row>
      <div class="divider"></div>
      <el-row class="row">
        <el-col :span="8" style="height: 100%">
          <div class="item border-right">
            <LabelItem
              title="本月新增"
              labelFloat="right"
              :content="deptEvaluation.newAddNum"
              unit="个"
              numberSize="1.25vw"
              labelSize="0.75vw"
              numberColor="#00FFFF"
            ></LabelItem>
          </div>
        </el-col>
        <el-col :span="8" style="height: 100%">
          <div class="item border-right">
            <LabelItem
              title="待整改"
              labelFloat="right"
              :content="deptEvaluation.toRectifyNum"
              unit="个"
              numberSize="1.25vw"
              labelSize="0.75vw"
              numberColor="#FC5F28"
            ></LabelItem>
          </div>
        </el-col>
        <el-col :span="8" style="height: 100%">
          <div class="item">
            <LabelItem
              title=" 逾期"
              labelFloat="right"
              :content="deptEvaluation.expectedNum"
              unit="个"
              numberSize="1.25vw"
              labelSize="0.75vw"
              numberColor="#FC5F28"
            >
            </LabelItem>
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import Card from "../../components/Card";
import LabelItem from "../../components/LabelItem";
import { mapState } from "vuex";
import iconImg from "@/assets/images/icon.png";
export default {
  components: {
    Card,
    LabelItem,
  },
  data() {
    return {
      titleIcon: iconImg,
    };
  },
  computed: {
    ...mapState({
      deptEvaluation: (state) => state.demo.deptEvaluation,
    }),
  },
  methods: {},
};
</script>

<style lang="scss" scoped>
.wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  .contents {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-around;
    // padding: cw(10) cw(20) 0 cw(20);

    .item {
      width: 100%;
      height: 100%;
    }

    .border-right {
      border-right: 1px solid #1676a1;
    }
  }

  .divider {
    width: 100%;
    height: 1px;
    background-color: #1676a1;
  }

  .row {
    width: 100%;
    height: 100%;
    // height: 104px;
    display: flex;
    align-items: center;
  }
}
</style>