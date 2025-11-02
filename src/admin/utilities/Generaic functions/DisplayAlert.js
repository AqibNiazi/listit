import toast from "react-hot-toast";
export default function DisplayAlert(status, msg) {
  if (status) {
    toast.success(msg);
  } else
    toast.error(
      msg?.response?.data?.error ||
        msg?.response?.data?.message ||
        msg?.message ||
        "something went wrong"
    );
}
