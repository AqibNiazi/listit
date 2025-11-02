import { axiosmain } from "../../../auth/axiosbase";
import DisplayAlert from "../DisplayAlert";
import { AdminToken } from "../GetAdminToken";
import { HandleLogout } from "../HandleLogout";

export const GetAllLogsAPI = async (pageNo, limit, from, to) => {
  let token = AdminToken();
  let endpoint;
  if (from && to) {
    endpoint = `/admin/get-admin-logs?limit=${limit || 5}&page=${
      pageNo || 1
    }&from=${from}&to=${to}`;
  } else {
    endpoint = `/admin/get-admin-logs?limit=${limit || 5}&page=${pageNo || 1}`;
  }
  try {
    let result = await axiosmain.get(endpoint, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      return result?.data;
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};

export const GetAllLogstoPrintAPI = async (from, to) => {
  let token = AdminToken();
  let endpoint;
  if (from && to) {
    endpoint = `/admin/get-admin-logs?limit=0&page=0&from=${from}&to=${to}`;
  } else {
    endpoint = `/admin/get-admin-logs?limit=0&page=0`;
  }
  try {
    let result = await axiosmain.get(endpoint, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 200) {
      return result?.data;
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};
