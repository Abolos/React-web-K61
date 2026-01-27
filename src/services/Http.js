import axios from "axios";
import { BASE_API } from "../shared/constants/app";
import { getRefreshToken } from "./Api";
import { refreshTokenSuccess } from "../redux-setup/reducers/auth";
import store from "../redux-setup/store";
const Htttp = axios.create({
  baseURL: BASE_API,
  withCredentials: true,
});

Htttp.interceptors.request.use(
  async (config) => {
    const token = await store.getState().auth.auth.accessToken;
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

Htttp.interceptors.response.use(
  (response) => {
    // console.log(response)

    return response;
  },
  async (error) => {
    const {response, config} = error;
    if(response?.data?.message == "Access token expired"){
      if(config?.url.includes("/auth/customers/refresh")){
        return Promise.reject(error);
      }
      const newAccessToken = (await getRefreshToken()).data.accessToken;
      store.dispatch(refreshTokenSuccess({newAccessToken}));
      return Htttp(config);
    }
    return Promise.reject(error);
  },
);

export default Htttp;
