import { axiosmain } from "../../../auth/axiosbase";
import DisplayAlert from "../DisplayAlert";
import { AdminToken } from "../GetAdminToken";
import { HandleLogout } from "../HandleLogout";

export const GetAllAdminsAPI = async (pageNo, limit, from, to) => {
  let token = AdminToken();
  let endpoint;
  if (from && to) {
    endpoint = `/admin/get-admin-listing?limit=${limit || 5}&page=${
      pageNo || 1
    }&from=${from}&to=${to}`;
  } else {
    endpoint = `/admin/get-admin-listing?limit=${limit || 5}&page=${
      pageNo || 1
    }`;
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

export const GetOptionsAPI = async () => {
  let token = AdminToken();
  let endpoint = `/admin/get-settings`;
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
export const AddNewAdminAPI = async (data) => {
  let token = AdminToken();
  let endpoint = `/admin/add-admin`;
  try {
    let result = await axiosmain.post(endpoint, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 201) {
      DisplayAlert(201, result?.data?.message);
      return 201;
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};
export const EditAdminAPI = async (data, id) => {
  let token = AdminToken();
  let endpoint = `/admin/edit-admin`;
  try {
    let result = await axiosmain.patch(`${endpoint}/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 201) {
      DisplayAlert(201, result?.data?.message);
      return 201;
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};
export const DeleteAdminAPI = async (id, status) => {
  let token = AdminToken();
  let endpoint = `/admin/edit-admin`;
  try {
    let result = await axiosmain.patch(
      `${endpoint}/${id}`,
      { isActive: status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (result.status === 201) {
      DisplayAlert(201, result?.data?.message);
      return 201;
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};
