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
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
import "./index.scss";
import "maplibre-gl/dist/maplibre-gl.css"; // 引入 Maplibre 样式
import { getCw, getCh } from "@/utils/size"; // 引入获取宽高的方法
import load from "@/utils/loading"; // 引入获取宽高的方法
Vue.prototype.$cw = getCw;
Vue.prototype.$ch = getCh;
Vue.prototype.$console = console;
Vue.use(ElementUI);
Vue.directive("load", load);
new Vue({
  el: "#app",
  router,
  store,
  render: (h) => h(App),
});
