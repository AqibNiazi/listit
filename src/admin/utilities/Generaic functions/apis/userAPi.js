import { axiosmain } from "../../../auth/axiosbase";
import DisplayAlert from "../DisplayAlert";
import { AdminToken } from "../GetAdminToken";
import { HandleLogout } from "../HandleLogout";

export const GetUsersAPI = async (pageNo, limit, from, to) => {
  let token = AdminToken();
  let api;
  if (from && to) {
    api = `/admin/get-user-listing?limit=${limit || 5}&page=${
      pageNo || 1
    }&from=${from}&to=${to}`;
  } else {
    api = `/admin/get-user-listing?limit=${limit || 5}&page=${pageNo || 1}`;
  }
  try {
    let result = await axiosmain.get(api, {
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

export const GetUsersAllDataAPI = async (from, to) => {
  let token = AdminToken();
  let api;
  if (from && to) {
    api = `/admin/get-user-listing?limit=0&page=0&from=${from}&to=${to}`;
  } else {
    api = `/admin/get-user-listing?limit=0&page=0`;
  }
  try {
    let result = await axiosmain.get(api, {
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
