const { defineConfig } = require("@vue/cli-service");
const path = require("path");

module.exports = defineConfig({
  transpileDependencies: true,
  lintOnSave: false,
  devServer: {
    client: {
      overlay: false,
      progress: false,
    },
  },

  // 全局 SCSS 变量
  css: {
    loaderOptions: {
      sass: {
        additionalData: `@use "@/assets/style/variable.scss" as *;`,
      },
    },
  },

  // 路径别名（修复后，正确写法）
  configureWebpack: {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
    },
  },
});
