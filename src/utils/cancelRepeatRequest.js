import Axios from "axios";

const pendingRequest = new Map();

/**
 * 添加待处理请求（用于取消重复请求）
 * @param {Object} config - axios 配置对象
 */
export function addPendingRequest(config) {
  if (!config["cancelRequest"]) {
    return false;
  }
  const requestKey = generateReqKey(config);
  if (pendingRequest.has(requestKey)) {
    const cancelToken = pendingRequest.get(requestKey);
    cancelToken(requestKey);
    config.cancelToken = new Axios.CancelToken((cancel) => {
      pendingRequest.set(requestKey, cancel);
    });
  } else {
    config.cancelToken =
      config.cancelToken ||
      new Axios.CancelToken((cancel) => {
        pendingRequest.set(requestKey, cancel);
      });
  }
}

/**
 * 移除待处理请求
 * @param {Object} response - axios 响应对象
 */
export function removePendingRequest(response) {
  if (response && response.config && response.config["cancelRequest"]) {
    const requestKey = generateReqKey(response.config);
    // 判断是否有这个 key
    if (pendingRequest.has(requestKey)) {
      const cancelToken = pendingRequest.get(requestKey);
      cancelToken(requestKey);
      pendingRequest.delete(requestKey);
    }
  }
}

/**
 * 生成请求唯一标识
 * @param {Object} config - axios 配置对象
 * @returns {string} 请求唯一标识
 */
function generateReqKey(config) {
  if (config && config.data && isJsonStr(config.data)) {
    config.data = JSON.parse(config.data);
  }
  const { method, url } = config;
  return [method, url].join("&");
}

/**
 * 判断字符串是否为 JSON 格式
 * @param {string} str - 待检测字符串
 * @returns {boolean} 是否为 JSON 字符串
 */
function isJsonStr(str) {
  if (typeof str === "string") {
    try {
      const obj = JSON.parse(str);
      return typeof obj === "object" && obj;
    } catch (e) {
      // 解析失败，不是 JSON 字符串
      return false;
    }
  }
  return false;
}
