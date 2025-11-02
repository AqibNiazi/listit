import axios from "axios";

// LocalZeeshan
// let url = "http://192.168.100.73:8081/api";

// Staging
// let url = "https://api.listit.mindzbase.tech/api";

// Production
let url = "https://api.listit.ae/api";

export const axiosmain = axios.create({
  baseURL: url,
});
