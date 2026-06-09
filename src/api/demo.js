/*
 * @Descripttion: 
 * @Author: xianghaifeng
 * @Date: 2025-09-22 14:19:03
 * @LastEditors: xianghaifeng
 * @LastEditTime: 2025-09-22 15:54:45
 */
import request from "@/utils/axios";
const API_PREFIX = '/zawx/csafety/wlg-hse/web/sm/hse/risk'
// 查询员工考核详情
export function getEmployeeDetail({ empId, ...params }) {
  console.log(params)
  const paramStr = Object.keys(params).map(key => `${key}=${params[key]}`).join('&')
  return request({
    url: `${API_PREFIX}/employees/${empId}?${paramStr}`,
    method: 'get'
  })
}
// 查询部门考核情况
export function getDepartmentDetail({ deptId, ...params }) {
  const paramStr = Object.keys(params).map(key => `${key}=${params[key]}`).join('&')
  return request({
    url: `${API_PREFIX}/departments/${deptId}?${paramStr}`,
    method: 'get'
  })
}