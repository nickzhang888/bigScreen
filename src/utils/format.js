/**
 * 格式化工具函数
 * @module utils/format
 */

/**
 * 格式化数字，添加千分位
 * @param {number|string} num - 数字
 * @param {number} [decimals=0] - 小数位数
 * @returns {string} 格式化后的字符串
 * @example
 * formatNumber(1234567.89, 2) // '1,234,567.89'
 */
export function formatNumber(num, decimals = 0) {
  if (num === null || num === undefined || num === "") return "-";
  const n = Number(num);
  if (isNaN(n)) return "-";
  return n.toLocaleString("zh-CN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * 格式化百分比
 * @param {number|string} value - 数值 (0-100)
 * @param {number} [decimals=1] - 小数位数
 * @returns {string} 格式化后的百分比字符串
 * @example
 * formatPercent(85.5) // '85.5%'
 */
export function formatPercent(value, decimals = 1) {
  if (value === null || value === undefined || value === "") return "-";
  const n = Number(value);
  if (isNaN(n)) return "-";
  return `${n.toFixed(decimals)}%`;
}

/**
 * 格式化文件大小
 * @param {number} bytes - 字节数
 * @param {number} [decimals=2] - 小数位数
 * @returns {string} 格式化后的文件大小
 * @example
 * formatFileSize(1024) // '1 KB'
 */
export function formatFileSize(bytes, decimals = 2) {
  if (bytes === 0) return "0 B";
  if (!bytes) return "-";

  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
}

/**
 * 格式化手机号（隐藏中间4位）
 * @param {string} phone - 手机号
 * @returns {string} 格式化后的手机号
 * @example
 * formatPhone('13812345678') // '138****5678'
 */
export function formatPhone(phone) {
  if (!phone) return "-";
  return String(phone).replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
}

/**
 * 格式化金额（带货币符号）
 * @param {number|string} amount - 金额
 * @param {string} [symbol='¥'] - 货币符号
 * @param {number} [decimals=2] - 小数位数
 * @returns {string} 格式化后的金额
 * @example
 * formatMoney(1234567.89) // '¥1,234,567.89'
 */
export function formatMoney(amount, symbol = "¥", decimals = 2) {
  if (amount === null || amount === undefined || amount === "") return "-";
  const n = Number(amount);
  if (isNaN(n)) return "-";
  return `${symbol}${formatNumber(n, decimals)}`;
}

/**
 * 补零
 * @param {number|string} num - 数字
 * @param {number} [length=2] - 目标长度
 * @returns {string} 补零后的字符串
 */
export function padZero(num, length = 2) {
  return String(num).padStart(length, "0");
}

/**
 * 格式化日期
 * @param {Date|string|number} date - 日期
 * @param {string} [format='YYYY-MM-DD HH:mm:ss'] - 格式
 * @returns {string} 格式化后的日期字符串
 * @example
 * formatDate(new Date(), 'YYYY-MM-DD') // '2025-03-24'
 */
export function formatDate(date, format = "YYYY-MM-DD HH:mm:ss") {
  if (!date) return "-";

  const d = new Date(date);
  if (isNaN(d.getTime())) return "-";

  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hours = d.getHours();
  const minutes = d.getMinutes();
  const seconds = d.getSeconds();

  const tokens = {
    YYYY: year,
    MM: padZero(month),
    DD: padZero(day),
    HH: padZero(hours),
    mm: padZero(minutes),
    ss: padZero(seconds),
  };

  let result = format;
  Object.keys(tokens).forEach((key) => {
    result = result.replace(new RegExp(key, "g"), tokens[key]);
  });

  return result;
}

/**
 * 格式化相对时间（几分钟前、几小时前等）
 * @param {Date|string|number} date - 日期
 * @returns {string} 相对时间描述
 */
export function formatRelativeTime(date) {
  if (!date) return "-";

  const d = new Date(date);
  if (isNaN(d.getTime())) return "-";

  const now = new Date();
  const diff = now.getTime() - d.getTime();

  const minute = 60 * 1000;
  const hour = 60 * minute;
  const day = 24 * hour;
  const week = 7 * day;
  const month = 30 * day;

  if (diff < minute) {
    return "刚刚";
  } else if (diff < hour) {
    return `${Math.floor(diff / minute)}分钟前`;
  } else if (diff < day) {
    return `${Math.floor(diff / hour)}小时前`;
  } else if (diff < week) {
    return `${Math.floor(diff / day)}天前`;
  } else if (diff < month) {
    return `${Math.floor(diff / week)}周前`;
  } else {
    return formatDate(date, "YYYY-MM-DD");
  }
}

/**
 * 截断字符串
 * @param {string} str - 字符串
 * @param {number} [length=50] - 最大长度
 * @param {string} [suffix='...'] - 后缀
 * @returns {string} 截断后的字符串
 */
export function truncate(str, length = 50, suffix = "...") {
  if (!str) return "-";
  if (str.length <= length) return str;
  return str.substring(0, length) + suffix;
}
/**
 * @description: 改变数据
 * @param {*} data 数据
 * @param {*} obj 对象
 * @return {*}
 */
export function formateData(data, obj) {
  const list = data.map((item) => {
    item.value = obj[item.key] || 0;
    return item;
  });
  return list;
}
