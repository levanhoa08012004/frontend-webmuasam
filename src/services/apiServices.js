import axios from "../utils/axiosCustomize"; // Adjust the import path as necessary

const postCreateNewUser = (
  email,
  password,
  username,
  address,
  gender,
  role=null,  
  image
) => {
   const data = new FormData();
  data.append("email", email);
  data.append("password", password);
  data.append("username", username);
  data.append("address", address);
  data.append("gender", String(gender || "MALE").toUpperCase());
  
  if (role !== null && role !== undefined) {
    data.append("roleId", role);
  }
  
  if (image) {
    data.append("images", image);
  }
  return axios.post("/api/v1/users", data,{ noRefresh: true, noAuth: true });
};

const getAllUsersWithPaginate = (page, limit) => {
  return axios.get(`/api/v1/users?page=${page}&size=${limit}`);
};

const putUpdateUser = (userId, username, role, image, address, gender) => {
  const data = new FormData();
  data.append("id", userId);
  data.append("username", username);
  if (role !== null && role !== undefined) {
    data.append("roleId", role);
  }
  if (image) {
    data.append("images", image);
  }
  data.append("address", address);
  data.append("gender", gender);
  for (let [key, value] of data.entries()) {
    console.log(key, value);
  }
  return axios.put(`/api/v1/users`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

const deleteUser = (userId) => {
  return axios.delete(`/api/v1/users/${userId}`);
};

//auth
const postLogin = (email, password) => {
  return axios.post("/api/v1/auth/login", {
    username: email,
    password: password,
  });
};

const logout = () => {
  return axios.post("/api/v1/auth/logout");
};

const getAccount = () => {
  return axios.get("/api/v1/auth/account");
};

const forgotPassword = (email) => {
  return axios.get("/api/v1/auth/email", {
    params: {
      email,
    },
  });
};

const changePassWord = (oldPassWord, newPassWord) => {
  return axios.put("/api/v1/auth/change-password", {
    oldPassWord,
    newPassWord,
  });
};
const refreshToken = (refreshToken)=>{
  return axios.get("/api/v1/auth/refresh",{
    refreshToken:refreshToken
  });
}
// Product related services
const getAllProducts = (
  name,
  minPrice,
  maxPrice,
  categoryId,
  page,
  limit,
  sort
) => {
  const queryParams = Object.entries({
    name,
    minPrice,
    maxPrice,
    categoryId,
    page,
    size: limit,
  })
    .filter(([_, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");

  // Thêm sort nếu có
  const url = sort
    ? `/api/v1/products${
        queryParams ? "?" + queryParams + "&" : "?"
      }sort=${sort}` // giữ dấu phẩy
    : `/api/v1/products${queryParams ? "?" + queryParams : ""}`;
  return axios.get(url);
};

const getBestSellingProducts = (
  name,
  minPrice,
  maxPrice,
  categoryId,
  page,
  limit,
  sort
) => {
  // Build query params cơ bản (không bao gồm sort)
  const queryParams = Object.entries({
    name,
    minPrice,
    maxPrice,
    categoryId,
    page,
    size: limit,
  })
    .filter(([_, value]) => value !== undefined && value !== null)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");

  // Thêm sort chỉ khi có giá trị
  const sortParam = sort ? `sort=${encodeURIComponent(sort)}` : "";

  // Nối queryParams + sort
  const url =
    `/api/v1/products/best-selling${queryParams || sortParam ? "?" : ""}` +
    [queryParams, sortParam].filter(Boolean).join("&");

  console.log(url);
  return axios.get(url);
};

const postCreateNewProduct = (name, price, description, categories, images) => {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("price", price.toString());
  formData.append("description", description);
  if (images && images.length > 0) {
    images.forEach((img) => {
      formData.append("images", img);
    });
  }
  if (categories && categories.length > 0) {
    categories.forEach((id) => formData.append("categories", id.toString()));
  }

  return axios.post("/api/v1/products", formData);
};

const deleteProduct = (productId) => {
  return axios.delete(`/api/v1/products/${productId}`);
};

const getProductById = (id) => {
  return axios.get(`/api/v1/products/${id}`);
};

const putUpdateProduct = (id, name, price, description, categories, images) => {
  const formData = new FormData();
  formData.append("id", id);
  formData.append("name", name);
  formData.append("price", price.toString());
  formData.append("description", description);
  if (images && images.length > 0) {
    images.forEach((img) => {
      formData.append("images", img);
    });
  }
  if (categories && categories.length > 0) {
    categories.forEach((id) => formData.append("categories", id.toString()));
  }

  return axios.put("/api/v1/products", formData);
};

//Category
const getAllCategories = (page,size) => {
  return axios.get(`/api/v1/categories?page=${page}&size=${size}`);
};
const postCreateNewCategory = (name) => {
  return axios.post("/api/v1/categories", { name: name });
};

const putUpdateCategory = (id, name) => {
  return axios.put(`/api/v1/categories`, {
    id: id,
    name: name,
  });
};
const deleteCategory = (id) => {
  return axios.delete(`/api/v1/categories/${id}`);
};

//ProductVariants
const getAllProductVariantsByProductId = (productId) => {
  return axios.get(`/api/v1/product_variants/all/${productId}`);
};

const postCreateVariant = (id, color, size, stockQuantity) => {
  return axios.post(`/api/v1/product_variants/${id}`, {
    color: color,
    size: size,
    stockQuantity: stockQuantity,
  });
};

const putUpdateVariant = (id,productVarientId, color, size, stockQuantity) => {
  return axios.put(`/api/v1/product_variants/${id}`, {
    id:productVarientId,
    color: color,
    size: size,
    stockQuantity: stockQuantity,
  });
};
const deleteVariant = (id) => {
  return axios.delete(`/api/v1/product_variants/${id}`);
};
const getVariant = (productId, size, color) => {
  return axios.get(
    `/api/v1/product_variants?productId=${productId}&color=${color}&sizep=${size}`
  );
};

// Permission related services
const getAllPermissions = (page, limit) => {
  return axios.get(`/api/v1/permissions?page=${page}&size=${limit}`);
};

const postCreateNewPermission = (name, apiPath, method, module) => {
  return axios.post("/api/v1/permissions", {
    name: name,
    apiPath: apiPath,
    method: method,
    module: module,
  });
};

const putUpdatePermission = (id, name, apiPath, method, module) => {
  return axios.put(`/api/v1/permissions`, {
    id: id,
    name: name,
    apiPath: apiPath,
    method: method,
    module: module,
  });
};

const deletePermission = (id) => {
  return axios.delete(`/api/v1/permissions/${id}`);
};

//Order
const getAllOrders = (page, limit, status) => {
  return axios.get(`/api/v1/orders?page=${page}&size=${limit}`, { status });
};
const getOrderById = (id) => {
  return axios.get(`/api/v1/orders/${id}`);
};
const getAllOrdersByUser = (page = 0, limit = 20) => {
  return axios.get("/api/v1/orders/user", {
    params: {
      page: page,
      size: limit,
    },
  });
};

const changeStatusAdmin = (id, status) => {
  return axios.put(`/api/v1/orders/status-admin`, null, {
    params: { orderId: id, status },
  });
};

const changeStatus = (id, status) => {
  return axios.put(`/api/v1/orders/status`, null, {
    params: { orderId: id, status },
  });
};

//Role
const getAllRoles = (page, limit) => {
  return axios.get(`/api/v1/roles?page=${page}&size=${limit}`);
};

const getRoleById = (id) => {
  return axios.get(`/api/v1/roles/${id}`);
};

const postCreateRole = (name, description, active, permissions) => {
  const permissionIds = permissions.map((p) => ({ id: p.id }));

  return axios.post(`/api/v1/roles`, {
    name,
    description,
    active,
    permissions: permissionIds,
  });
};

const putUpdateRole = (id, name, description, active, permissions) => {
  return axios.put(`/api/v1/roles`, {
    id,
    name,
    description,
    active,
    permissions,
  });
};
const deleteRole = (id) => {
  return axios.delete(`/api/v1/roles/${id}`);
};

// cart
const getCart = () => {
  return axios.get(`/api/v1/cartitems/cart`);
};
const addItemToCart = (cartId, variantId, quantity) => {
  return axios.post(
    `/api/v1/cartitems`,
    {
      cartId,
      variantId,
      quantity,
    },
    { hasProgress: false }
  );
};

const updateCartItem = (cartItemId, quantity) => {
  console.log(cartItemId, quantity);
  return axios.put(
    `/api/v1/cartitems/update?cartItemId=${cartItemId}&quantity=${quantity}`
  );
};

const removeCartItem = (cartItem) => {
  return axios.delete(`/api/v1/cartitems/${cartItem}`);
};

//payment
const paymentByCash = (fullname, phoneNumber, email, address, voucherCode) => {
  console.log("api:", voucherCode);
  return axios.post("/api/v1/orders/cash", {
    fullName: fullname,
    phoneNumber,
    email,
    address,
    voucherCode,
  });
};

const paymentByMomo = (fullname, phoneNumber, email, address, voucherCode) => {
  return axios.post("/api/momo/create", {
    fullName: fullname,
    phoneNumber,
    email,
    address,
    voucherCode,
  });
};

//voucher
const getAllVoucher = (page, limit) => {
  return axios.get(`/api/v1/voucher?page=${page}&size=${limit}`);
};
const getVoucherById = (id) => {
  return axios.get(`/api/v1/voucher/${id}`);
};

const createNewVoucher = (
  code,
  description,
  minOrder,
  discountPercent,
  discountAmount,
  startDate,
  endDate
) => {
  return axios.post("/api/v1/voucher", {
    code,
    description,
    minOrder,
    discountPercent,
    discountAmount,
    startDate,
    endDate,
  });
};
const updateVoucher = (
  id,
  code,
  description,
  minOrder,
  discountPercent,
  discountAmount,
  startDate,
  endDate,
  status
) => {
  return axios.put(`/api/v1/voucher`, {
    id,
    code,
    description,
    minOrder,
    discountPercent,
    discountAmount,
    startDate,
    endDate,
    status,
  });
};

const deleteVoucher = (id) => {
  return axios.delete(`/api/v1/voucher/${id}`);
};
const checkVoucher = (code, totalPrice) => {
  return axios.get("/api/v1/voucher/check", {
    params: {
      code: code,
      totalPrice: totalPrice,
    },
  });
};

const addReview = (
  comment,
  rating,
  createdAt,
  imageBases,
  productId,
  userId
) => {
  const data = new FormData();
  data.append("comment", comment);
  data.append("rating", rating);

  // ✅ convert về ISO string thay vì Date.toString()
  data.append("createdAt", new Date(createdAt).toISOString());

  if (imageBases && imageBases.length > 0) {
    imageBases.forEach((img) => {
      data.append("imageBases", img);
    });
  }

  data.append("productId", productId);
  data.append("userId", userId);
  console.log(userId, productId);
  return axios.post("/api/v1/reviews", data);
};

const getAllReviewByProductId = (page, size, productId) => {
  console.log("productId",productId);
  return axios.get(`/api/v1/reviews?page=${page}&size=${size}&productId=${productId}`);
};

const getDashboardByDay = (start, end) => {
  const startIso = new Date(start).toISOString();
  const endIso = new Date(end).toISOString();
  return axios.get("/api/v1/orders/day", {
    params: { start: startIso, end: endIso },
  });
};
const getDashboardByMonth = (month,year)=>{
  return axios.get("api/v1/orders/month",{
    params: {
        month,
        year
      }
  })
};
const getDashboardByYear = (year)=>{
  return axios.get("api/v1/orders/year",{
    params: {
        year
      }
  })
};
export {
  postCreateNewUser,
  getAllUsersWithPaginate,
  putUpdateUser,
  deleteUser,
  getAllRoles,
  postLogin,
  logout,
  getAccount,
  forgotPassword,
  changePassWord,
  refreshToken,
  getAllProducts,
  getBestSellingProducts,
  postCreateNewProduct,
  putUpdateProduct,
  deleteProduct,
  getAllCategories,
  postCreateNewCategory,
  putUpdateCategory,
  deleteCategory,
  getProductById,
  getAllProductVariantsByProductId,
  postCreateVariant,
  putUpdateVariant,
  getVariant,
  deleteVariant,
  getAllPermissions,
  postCreateNewPermission,
  putUpdatePermission,
  deletePermission,
  getAllOrders,
  getOrderById,
  getAllOrdersByUser,
  getRoleById,
  changeStatus,
  changeStatusAdmin,
  postCreateRole,
  putUpdateRole,
  deleteRole,
  getCart,
  addItemToCart,
  updateCartItem,
  removeCartItem,
  paymentByCash,
  paymentByMomo,
  getAllVoucher,
  getVoucherById,
  createNewVoucher,
  updateVoucher,
  deleteVoucher,
  checkVoucher,
  addReview,
  getAllReviewByProductId,
  getDashboardByDay,
  getDashboardByMonth,
  getDashboardByYear
};
