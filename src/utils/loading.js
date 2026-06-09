/**
 * v-load 指令
 *
 * 用法：
 *   v-load="isLoading"                                   布尔值控制显隐，默认旋转圆环
 *   v-load:dots="isLoading"                              指定类型
 *   v-load.fullscreen="isLoading"                        全屏模式
 *   v-load:dots.fullscreen="isLoading"                   组合使用
 *   v-load="{ visible: isLoading, text: '处理中', background: 'rgba(0,0,0,0.3)' }"
 *   v-load:ring="{ visible: isLoading, text: '处理中' }"  arg + 对象组合
 */
import Vue from "vue";
import CustomLoading from "@/views/bigScreen/components/CustomLoading.vue";

const LoadingConstructor = Vue.extend(CustomLoading);

const defaults = {
  visible: false,
  text: "加载中...",
  type: "spinner",
  fullscreen: false,
  background: "",
};

function resolveOptions(binding) {
  const val = binding.value;
  const arg = binding.arg;

  // value 是布尔值
  if (typeof val === "boolean") {
    return {
      visible: val,
      text: defaults.text,
      type: arg || defaults.type,
      fullscreen: !!binding.modifiers.fullscreen,
      background: "",
    };
  }

  // value 是对象
  const options = Object.assign({}, defaults, val || {});
  if (arg && ["spinner", "ring", "dots", "scan"].includes(arg)) {
    options.type = arg;
  }
  if (binding.modifiers.fullscreen) {
    options.fullscreen = true;
  }
  return options;
}

function getStyle(el) {
  return window.getComputedStyle(el).position;
}

function mount(el, binding) {
  if (el._loadingInstance) return;

  const options = resolveOptions(binding);

  const instance = new LoadingConstructor({
    propsData: {
      loading: true,
      text: options.text,
      type: options.type,
      fullscreen: options.fullscreen,
      overlayBackground: options.background,
    },
    el: document.createElement("div"),
  });

  el._loadingInstance = instance;

  if (options.fullscreen) {
    document.body.appendChild(instance.$el);
  } else {
    if (getStyle(el) === "static") {
      el.style.position = "relative";
    }
    el.appendChild(instance.$el);
  }
}

function unmount(el) {
  if (!el._loadingInstance) return;

  const vm = el._loadingInstance;
  vm.$props.loading = false;

  setTimeout(() => {
    if (vm.$el && vm.$el.parentNode) {
      vm.$el.parentNode.removeChild(vm.$el);
    }
    vm.$destroy();
    el._loadingInstance = null;
  }, 250);
}

function update(el, binding) {
  const options = resolveOptions(binding);

  if (options.visible) {
    if (!el._loadingInstance) {
      mount(el, binding);
    } else {
      const instance = el._loadingInstance;
      instance.$props.type = options.type;
      instance.$props.text = options.text;
      instance.$props.overlayBackground = options.background;
    }
  } else {
    unmount(el);
  }
}

Vue.directive("load", {
  bind: update,
  update,
  unbind: unmount,
});
