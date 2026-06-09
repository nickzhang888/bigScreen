/*
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-30 16:02:44
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-30 10:26:45
 */
// src/store/index.js
import Vue from 'vue';
import Vuex from 'vuex';
import app from './modules/app';
import map from './modules/map';
import demo from './modules/demo';

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    app,
    map,
    demo
  },
});