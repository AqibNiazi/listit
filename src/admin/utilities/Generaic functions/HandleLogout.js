export const HandleLogout = () => {
  localStorage.removeItem("admintoken");
  window.location.href = "/adminLogin";
};
