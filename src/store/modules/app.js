/*
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-10-14 09:28:41
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2026-01-19 16:33:10
 */
// src/store/modules/app.js
import { EventBus } from '@/utils/eventBus';

const state = {
  activeModule: 1, // 默认激活模块1
};

const mutations = {
  SET_ACTIVE_MODULE(state, moduleName) {
    state.activeModule = moduleName;
  },

};

const actions = {
  changeModule({ commit }, moduleName) {
    commit('SET_ACTIVE_MODULE', moduleName);
    // 发布模块切换事件
    EventBus.$emit('moduleChanged', moduleName);
  },
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};