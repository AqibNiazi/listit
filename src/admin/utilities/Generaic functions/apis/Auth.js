import { axiosmain } from "../../../auth/axiosbase";
import DisplayAlert from "../DisplayAlert";

export const AdminLogin = async (data) => {
  try {
    let result = await axiosmain.post("auth/users/login", data);
    if (result.status === 200) {
      return result?.data;
    }
  } catch (error) {
    DisplayAlert("", error);
  }
};
