export const AdminToken = () => {
  let token = localStorage.getItem("admintoken");
  if (token) {
    return JSON.parse(token);
  } else {
    return null;
  }
};
