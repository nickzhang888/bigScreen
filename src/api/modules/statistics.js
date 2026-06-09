/**
 * 统计相关 API
 * @module api/modules/statistics
 */

import request from '@/utils/axios'

const API_PREFIX = '/zawx/csafety/wlg-hse/web/sm/hse/risk'

/**
 * 获取员工详情
 * @param {Object} params
 * @param {string} params.empId - 员工ID
 * @param {string} [params.startDate] - 开始日期
 * @param {string} [params.endDate] - 结束日期
 * @returns {Promise<Object>}
 */
export function getEmployeeDetail(params) {
  const { empId, ...rest } = params
  return request({
    url: `${API_PREFIX}/employees/${empId}`,
    method: 'get',
    params: rest
  })
}

/**
 * 获取检维修工单统计
 * @param {Object} params
 * @param {string} [params.year] - 年份
 * @param {string} [params.department] - 部门
 * @returns {Promise<Object>}
 */
export function getMaintenanceStats(params) {
  return request({
    url: `${API_PREFIX}/maintenance/stats`,
    method: 'get',
    params
  })
}

/**
 * 获取危险作业统计
 * @param {Object} params
 * @returns {Promise<Object>}
 */
export function getHazardousWorkStats(params) {
  return request({
    url: `${API_PREFIX}/hazardous-work/stats`,
    method: 'get',
    params
  })
}

/**
 * 获取整改完成率
 * @param {Object} params
 * @param {string} [params.year] - 年份
 * @returns {Promise<Object>}
 */
export function getRectificationRate(params) {
  return request({
    url: `${API_PREFIX}/rectification/rate`,
    method: 'get',
    params
  })
}
