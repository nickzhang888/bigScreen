/*
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-12 15:28:15
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-09-15 09:40:41
 */
const baseWidth = 1920;
const baseHeight = 1080;
// 缩放后的宽度
export function getCw(px) {
  // 获取当前屏幕宽度
  const clientWidth = document.body.clientWidth || document.documentElement.clientWidth;
  // 计算缩放比例
  const scale = clientWidth / baseWidth;
  // 返回缩放后的宽度
  return px * scale;
}
// 缩放后的高度
export function getCh(px) {
  const clientHeight = document.body.clientHeight || document.documentElement.clientHeight;
  const scale = clientHeight / baseHeight;
  return px * scale;
}
// 缩放后的字体大小,最小为10
export function getFontSize(px, min = 10) {
  const clientHeight = document.body.clientHeight || document.documentElement.clientHeight;
  const scale = clientHeight / baseHeight;
  return Math.max(px * scale, min);
}