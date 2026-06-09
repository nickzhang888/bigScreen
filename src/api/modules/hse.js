import request from "@/utils/axios";

const API_PREFIX = "/zawx/csafety/wlg-hse";
// 隐患管理
export function getDangerCount(params) {
  return request({
    url: `${API_PREFIX}/hiddenTroubleManage/countLastTenDays`,
    method: "post",
    // params,
  });
}
//特殊作业汇总
export function getSpecialJobCount(params) {
  return request({
    url: `${API_PREFIX}/specialWorkSummary/getMonthSpecialWorkData`,
    method: "post",
    // params,
  });
}
//部门巡检记录汇总
export function getInspectRecordCount(params) {
  return request({
    url: `${API_PREFIX}/deptInspection/getMonthDeptInspectionData`,
    method: "post",
    // params,
  });
}
//巡检点管理
export function getInspectPoint(params) {
  return request({
    url: `${API_PREFIX}/inspectionPoint/getInspectionPointData`,
    method: "post",
    // params,
  });
}
//计划类型分布
export function getPlanType(params) {
  return request({
    url: `${API_PREFIX}/inspectionPlan/getMonthInspectionPlanData`,
    method: "post",
    // params,
  });
}
//证书到期统计
export function getCertificateExpireStatistics(params) {
  return request({
    url: `${API_PREFIX}/certificateExpire/getCertificateExpireStatistics`,
    method: "post",
    // params,
  });
}
//重大风险源
export function getMajorRiskSourceData(params) {
  return request({
    url: `${API_PREFIX}/majorRiskSource/getMajorRiskSourceData`,
    method: "post",
    // params,
  });
}
//变更管理
export function getChangeCount(params) {
  return request({
    url: `${API_PREFIX}/changeManage/getChangeManageStatistics?year=${params.year}`,
    method: "post",
  });
}
