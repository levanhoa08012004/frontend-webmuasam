import { toast } from "react-toastify";
import {
  addItemToCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "../../services/apiServices";
import CustomToast from "../../components/toast/CustomToast";

export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const UPDATE_CART_ITEM = "UPDATE_CART_ITEM";
export const UPDATE_CART_ITEM_FAIL = "UPDATE_CART_ITEM_FAIL";
export const CLEAR_CART = "CLEAR_CART";
export const FETCH_CART_SUCCESS = "FETCH_CART_SUCCESS";
export const ADD_CART_FAIL = "ADD_CART_FAIL";
export const UPDATE_TOTAL_PRICE_CART = "UPDATE_TOTAL_PRICE_CART";

export const fetchCartSuccess = (data) => ({
  type: FETCH_CART_SUCCESS,
  payload: data,
});

export const updateTotalPriceCart = (totalPrice) => ({
  type: UPDATE_TOTAL_PRICE_CART,
  payload: totalPrice,
});

export const addToCart =
  (productVariant, quantity, price, images, name, navigate) =>
  async (dispatch, getState) => {
    const { account } = getState().user; // Lấy user từ Redux (giả sử bạn lưu user ở đây)
    const token = account?.access_token;
    console.log(account);

    if (!token) {
      toast.warn("Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!");
      navigate("/login");
      return;
    }

    dispatch({
      type: ADD_TO_CART,
      payload: { productVariant, quantity, price },
    });

    try {
      const { cart } = getState().cart;
      const cartId = cart?.id;

      await addItemToCart(cartId, productVariant.id, quantity);

      const cartUpdate = await getCart();
      if (cartUpdate && cartUpdate.statusCode === 200) {
        dispatch({ type: FETCH_CART_SUCCESS, payload: cartUpdate.data });
      } else {
        toast.error(cart.error);
      }

      toast.success(
        <CustomToast
          productVariant={productVariant}
          quantity={quantity}
          price={price}
          images={images}
          name={name}
        />
      );
    } catch (error) {
      console.error("Add to cart error:", error);
      dispatch({
        type: ADD_CART_FAIL,
        payload: { productVariant, quantity, price },
      });
    }
  };


export const clearCart = () => {
  return {
    type: CLEAR_CART,
  };
};
export const updateQuantity =
  (cartItemId, quantity) => async (dispatch, getState) => {
    const oldCart = getState().cart;
    dispatch({
      type: UPDATE_CART_ITEM,
      payload: { cartItemId, quantity },
    });
    try {
      console.log("1", cartItemId);
      await updateCartItem(cartItemId, quantity);
    } catch (error) {
      dispatch({ type: UPDATE_CART_ITEM_FAIL, payload: { oldCart } });
    }
  };

export const removeFromCart = (cartItemId) => async (dispatch, getState) => {
  const oldCart = getState().cart;

  dispatch({
    type: REMOVE_FROM_CART,
    payload: { cartItemId },
  });

  try {
    await removeCartItem(cartItemId);
  } catch (error) {
    dispatch({ type: UPDATE_CART_ITEM_FAIL, payload: { oldCart } });
  }
};
