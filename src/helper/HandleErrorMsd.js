import toast from "react-hot-toast";
export default function HandleErrorMsg(status, msg) {
  if (status) {
    toast.success(msg);
  } else
    toast.error(
      msg?.response?.data?.message || msg?.message || "something went wrong"
    );
}
