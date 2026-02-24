import Htttp from "./Http";
export const getProducts = (config) => Htttp.get("/products", config);
export const getCategories = () => Htttp.get("/categories");
export const getProduct = (id) => Htttp.get(`/products/${id}`);
export const getProductCategory = (id, config) =>
  Htttp.get(`/categories/${id}/products`, config);
export const getCategory = (id) => Htttp.get(`/categories/${id}`);
export const getComments = (id, config) =>
  Htttp.get(`/products/${id}/comments`, config);
export const createComment = (id, data) =>
  Htttp.post(`/products/${id}/comments`, data);

export const CreateOrder = (data) => {
  return Htttp.post(`/customers/orders`, data);
};

export const getBanners = (config) => Htttp.get("/banners", config);
export const getSliders = (config) => Htttp.get("/sliders", config);
export const registerCustomer = (data) =>
  Htttp.post("/auth/customers/register", data);
export const loginCustomer = (data) =>
  Htttp.post("/auth/customers/login", data);
export const getProfile = () => Htttp.get("/auth/customers/me");
export const getOrderList = (config) => Htttp.get("/customers/orders", config);
export const getOrderDetail = (id) => Htttp.get(`/customers/orders/${id}`);
export const orderCancel = (id) =>
  Htttp.patch(`/customers/orders/${id}/cancel`);
export const logoutCustomer = () => Htttp.post("/auth/customers/logout");
export const getRefreshToken = () => Htttp.post("/auth/customers/refresh");
export const updateInforCustormer = (data) => Htttp.put("/customers/me", data);
 
