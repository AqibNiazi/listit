import { axiosmain } from "../../../auth/axiosbase";
import DisplayAlert from "../DisplayAlert";
import { AdminToken } from "../GetAdminToken";
import { HandleLogout } from "../HandleLogout";

export const GetBannerDataEndpoint = async () => {
  let token = AdminToken();
  try {
    let result = await axiosmain.get(
      `/admin/get-settings?key=Homepage Banner`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (result.status === 200) {
      return result?.data?.data;
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};
export const UploadBannerImageEndpoint = async (formdata) => {
  try {
    let result = await axiosmain.post(`files/upload`, formdata);
    if (result.status === 201) {
      DisplayAlert(200, result?.data?.message);
      return result?.data?.data;
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};

export const SubmitBannerDataEndpoint = async (data) => {
  let token = AdminToken();

  try {
    let result = await axiosmain.post(`/admin/add-setting`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (result.status === 201) {
      DisplayAlert(200, result?.data?.message);
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};
