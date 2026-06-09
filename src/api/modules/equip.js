import request from "@/utils/axios";

const API_PREFIX = "/zawx/csafety/wlg-hse";
export const getDeviceLevelRatio = (data) => {
  return request({
    url: `${API_PREFIX}/deviceScreen/getDeviceLevelRatio`,
    method: "post",
    data,
  });
};
export const getMonthlyRepairOrders = (data) => {
  return request({
    url: `${API_PREFIX}/deviceScreen/getMonthlyRepairOrders`,
    method: "post",
    data,
  });
};
export const getInspectionTaskDetails = (data) => {
  return request({
    url: `${API_PREFIX}/deviceScreen/getInspectionTaskDetails`,
    method: "post",
    data,
  });
};
export const getRepairTaskManage = (data) => {
  return request({
    url: `${API_PREFIX}/deviceScreen/getRepairTaskManagement`,
    method: "post",
    data,
  });
};
export const getHazardRectification = (data) => {
  console.info(data);
  return request({
    url: `${API_PREFIX}/deviceScreen/getHazardRectification?year=${data.year}`,
    method: "post",
    // data,
  });
};
export const getMaintenanceManage = (data) => {
  console.info(data);
  return request({
    url: `${API_PREFIX}/deviceScreen/getMaintenanceManagement?deviceType=${data.deviceType}`,
    method: "post",
    data,
  });
};
