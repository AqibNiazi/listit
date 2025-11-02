import { axiosmain } from "../../../auth/axiosbase";
import DisplayAlert from "../DisplayAlert";
import { AdminToken } from "../GetAdminToken";
import { HandleLogout } from "../HandleLogout";

export const GetUserAds = async (categoryName, id) => {
  let token = AdminToken();

  try {
    let result = await axiosmain.get(`/admin/user-ads/${categoryName}/${id}`, {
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
export const GetAdDetail = async (id) => {
  let token = AdminToken();
  try {
    let result = await axiosmain.get(`/vehicles/summary/${id}`, {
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

export const ApproveAd = async (id, bodydata) => {
  let token = AdminToken();
  try {
    let result = await axiosmain.patch(`/admin/ad-update/${id}`, bodydata, {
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

export const GetWhoReported = async (id) => {
  let token = AdminToken();
  try {
    let result = await axiosmain.get(`/admin/ads/bad-reporters/${id}`, {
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

export const DeleteAdCompletelyAPI = async (id) => {
  let token = AdminToken();
  let body = {
    data: {
      ad_ids: [id],
    },
  };
  try {
    let result = await axiosmain.delete(`/admin/remove-ad-completely`, {
      data: body,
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
