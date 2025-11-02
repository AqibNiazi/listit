import { axiosmain } from "../../../auth/axiosbase";
import DisplayAlert from "../DisplayAlert";
import { AdminToken } from "../GetAdminToken";
import { HandleLogout } from "../HandleLogout";

export const GetEmailTemplateEndpoint = async () => {
  let token = AdminToken();
  try {
    let result = await axiosmain.get(`/admin/get-email-templates`, {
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

export const EditEmailTemplateEndpoint = async (data) => {
  let token = AdminToken();
  let body = {
    data: {
      type: data?.type,
      subject: data?.subject,
      subjectAr: data?.subjectAr,
      body: data?.body,
      bodyAr: data?.bodyAr,
      notificationBody: data?.notificationBody,
      notificationBodyAr: data?.notificationBodyAr,
      isActive: !data?.isActive,
    },
  };
  try {
    let result = await axiosmain.patch(
      `/admin/edit-email-template/${data?._id}`,
      body,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    if (result.status === 200) {
      DisplayAlert(200, result?.data?.message);
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      HandleLogout();
    }
    DisplayAlert("", error);
  }
};
