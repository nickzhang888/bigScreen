/*
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-22 13:14:15
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-13 11:29:50
 */
import { getEmployeeDetail, getDepartmentDetail } from '@/api/demo'
export const state = () => ({
  empEvaluation: {
    // 任务数量
    taskNum: 80,
    // 已完成数量
    taskFinishNum: 60,
    // 任务完成率
    taskFinishRate: 75,
    // 个人排名
    rank: 1, // 个人排名
    // 个人排名率
    rankRate: 100, // 个人排名率
    // 个人得分
    score: 100, // 个人得分
  },
  deptEvaluation: {
    // 任务总数
    taskNum: 80,
    // 已完成数量
    taskFinishNum: 61,
    // 任务完成率
    taskFinishRate: 75.3,
    // 隐患数量
    hiddenDangerNum: 10,
    // 已验收
    hiddenDangerCheckNum: 5,
    // 隐患整改率
    hiddenDangerRectifyRate: 50,
    // 一般隐患数量
    generalHiddenDangerNum: 5,
    // 重大隐患数量
    majorHiddenDangerNum: 5,
    // 本月新增
    newAddNum: 5,
    // 待整改
    toRectifyNum: 5,
    // 预期
    expectedNum: 5,
  },
})
export const getters = {
  empEvaluation: state => state.empEvaluation,
  deptEvaluation: state => state.deptEvaluation,
}
export const mutations = {
  SET_EMP_EVALUATION(state, data) {
    state.empEvaluation = data || {}
  },
  SET_DEPT_EVALUATION(state, data) {
    state.deptEvaluation = data || {}
  },
}
export const actions = {
  async getEmpEvaluation({ commit }, data) {
    const res = await getEmployeeDetail(data)
    commit('SET_EMP_EVALUATION', res?.data)
  },
  async getDeptEvaluation({ commit }, data) {
    const res = await getDepartmentDetail(data)
    commit('SET_DEPT_EVALUATION', res?.data)
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
}