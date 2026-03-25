import API_CONFIG from "./config"
import axios from "axios"

const api = axios.create({
  baseURL: API_CONFIG.BASEURL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json",
  }
})

export default api