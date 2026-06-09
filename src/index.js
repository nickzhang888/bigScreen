/*
 * @Descripttion:
 * @Author: xianghaifeng
 * @Date: 2025-09-10 14:27:07
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-10-14 09:27:17
 */
import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";
import "element-ui/lib/theme-chalk/index.css";
import "./index.css";
import "maplibre-gl/dist/maplibre-gl.css"; // 引入 Maplibre 样式
import { getCw, getCh } from "@/utils/size"; // 引入获取宽高的方法
import "@/utils/loading"; // v-load 指令
Vue.prototype.$cw = getCw;
Vue.prototype.$ch = getCh;
Vue.prototype.$console = console;
new Vue({
  el: "#app",
  router,
  store,
  render: (h) => h(App),
});
