import axios from "axios";
import { BASE_API } from "../shared/constants/app";
const Htttp = axios.create({
  baseURL: BASE_API,
});

export default Htttp;
