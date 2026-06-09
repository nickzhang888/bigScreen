/*
 * @Descripttion: Axios 请求封装
 * @Author: xianghaifeng
 * @Date: 2025-09-17 13:49:03
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-03-24
 */
import qs from "qs";
import axios from "axios";
import { Message } from 'element-ui'
import {
  addPendingRequest,
  removePendingRequest,
} from "./cancelRepeatRequest";
import {
  HTTP_STATUS,
  SUCCESS_CODES,
  REQUEST_TIMEOUT,
  API_PREFIX
} from '@/constants/api'
import { APP_CONFIG } from '@/config'

/**
 * 对象序列化
 */
export function serialize(data) {
  const list = [];
  Object.keys(data).forEach((ele) => {
    list.push(`${ele}=${data[ele]}`);
  });
  return list.join("&");
}

const request = axios.create({
  baseURL: APP_CONFIG.api?.baseURL || API_PREFIX.DEFAULT,
  timeout: APP_CONFIG.api?.timeout || REQUEST_TIMEOUT,
  withCredentials: true,
  validateStatus(status) {
    return status <= HTTP_STATUS.SERVER_ERROR;
  },
});

request.interceptors.request.use(
  (config) => {
    // headers中配置serialize为true开启序列化
    if (config.method === "post" && config.headers.serialize) {
      config.data = serialize(config.data);
      delete config.data.serialize;
    }

    // 处理get 请求的数组 springmvc 可以处理
    if (config.method === "get") {
      config.paramsSerializer = function (params) {
        return qs.stringify(params, { arrayFormat: "repeat" });
      };
    }

    // SAPI 前缀特殊处理
    if (config.url.indexOf(API_PREFIX.SAPI) !== -1) {
      config.baseURL = ''
    }

    addPendingRequest(config);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

request.interceptors.response.use(
  (res) => {
    removePendingRequest(res);
    const status = Number(res.status) || HTTP_STATUS.OK;
    const code = res.data?.code;
    const message = res.data?.msg;

    // 错误的请求
    if (status !== HTTP_STATUS.OK || (code && !SUCCESS_CODES.includes(code))) {
      Message.error(message)
      return Promise.reject(new Error(message));
    }
    return res.data;
  },
  (error) => {
    return Promise.reject(new Error(error));
  },
);

export default request;
