/*
 * @Descripttion:
 * @Author: xianghaifeng
 * @Date: 2025-09-10 14:27:07
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2026-03-24 14:55:20
 */
import VueRouter from "vue-router";
import Vue from "vue";
import { route } from "../../package.json";

Vue.use(VueRouter);
export const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import(/* webpackChunkName: "risk" */ "../views/Home.vue"),
  },
  {
    path: "/compDemo",
    name: "CompDemo",
    meta: {
      title: "大屏组件示例",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "comp-demo" */ "../views/bigScreen/comp-demo/index.vue"
      ),
  },
  {
    path: "/demo2",
    name: "Demo2",
    meta: {
      title: "大屏布局示例1",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "demo2" */ "../views/bigScreen/demo2/index.vue"
      ),
  },
  {
    path: "/demo3",
    name: "Demo3",
    meta: {
      title: "大屏布局示例2",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "demo3" */ "../views/bigScreen/demo3/index.vue"
      ),
  },
  {
    path: "/demo4",
    name: "Demo4",
    meta: {
      title: "大屏布局示例3",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "demo4" */ "../views/bigScreen/demo4/index.vue"
      ),
  },
  {
    path: "/demo5",
    name: "Demo5",
    meta: {
      title: "大屏布局示例4",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "demo5" */ "../views/bigScreen/demo5/index.vue"
      ),
  },
  {
    path: "/demo6",
    name: "Demo6",
    meta: {
      title: "大屏布局示例5",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "demo6" */ "../views/bigScreen/demo6/index.vue"
      ),
  },
  {
    path: "/demo",
    name: "Demo",
    meta: {
      title: "大屏布局示例6",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "demo" */ "../views/bigScreen/demo/index.vue"
      ),
  },
  {
    path: "/demo7",
    name: "Demo7",
    meta: {
      title: "大屏示例7",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(
        /* webpackChunkName: "demo7" */ "../views/bigScreen/demo7/index.vue"
      ),
  },
  {
    path: "/hse",
    name: "Hse",
    meta: {
      title: "大屏HSE",
      // unPublish: true // 有这个标识的页面不发布
    },
    component: () =>
      import(/* webpackChunkName: "hse" */ "../views/bigScreen/hse/index.vue"),
  },
  {
    path: "/equipDashboard",
    name: "EquipDashboard",
    meta: {
      title: "设备运行看板",
    },
    component: () =>
      import(
        /* webpackChunkName: "equipDashboard" */ "../views/bigScreen/equipDashboard/index.vue"
      ),
  },
  {
    path: "/demo8",
    name: "Demo8",
    meta: {
      title: "大屏示例8",
    },
    component: () =>
      import(
        /* webpackChunkName: "demo8" */ "../views/bigScreen/demo8/index.vue"
      ),
  },
];

const router = new VueRouter({
  mode: "history",
  base: "/csafety-bigscreen",
  routes,
});

export default router;
