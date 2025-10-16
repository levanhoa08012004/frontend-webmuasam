import {
  ADD_TO_CART,
  UPDATE_CART_ITEM,
  CLEAR_CART,
  REMOVE_FROM_CART,
  FETCH_CART_SUCCESS,
  ADD_CART_FAIL,
  UPDATE_TOTAL_PRICE_CART,
} from "../action/cartAction";

const INITIAL_STATE = {
  cart: {
    id: "",
    totalQuantity: 0,
    totalPrice: 0,
    items: [],
  },
};

const cartReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case FETCH_CART_SUCCESS:
      return {
        ...state,
        cart: {
          id: action?.payload?.id,
          totalQuantity: action?.payload?.quantityTotal,
          totalPrice: action?.payload?.totalPrice,
          items: action?.payload?.cartItems,
        },
      };
    case ADD_TO_CART: {
      const { productVariant, quantity, price } = action.payload;
      console.log("Action payload:", action.payload, state.cart);
      const existingItemIndex = state.cart.items.findIndex(
        (item) => item.productVariant.id === productVariant.id
      );
      if (existingItemIndex !== -1) {
        return {
          ...state,
          cart: {
            id: state.cart.id,
            totalQuantity: state.cart.totalQuantity + quantity,
            totalPrice: state.cart.totalPrice + productVariant.price * quantity,
            items: state.cart.items.map((item, index) =>
              index === existingItemIndex
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          },
        };
      } else {
        return {
          ...state,
          cart: {
            id: state.cart.id,
            totalQuantity: state.cart.totalQuantity + quantity,
            totalPrice: state.cart.totalPrice + price * quantity,
            items: [
              ...state.cart.items,
              { id: "", quantity, price, productVariant },
            ],
          },
        };
      }
    }
    case ADD_CART_FAIL: {
      const { productVariant, quantity, price } = action.payload;
      console.log("Rollback Action payload:", action.payload, state.cart);
      const itemIndex = state.cart.items.findIndex(
        (item) => item.productVariant.id === productVariant.id
      );

      if (itemIndex === -1) return state; // item không tồn tại, không cần rollback

      const item = state.cart.items[itemIndex];
      const newQuantity = item.quantity - quantity;

      const newItems =
        newQuantity > 0
          ? state.cart.items.map((i, index) =>
              index === itemIndex ? { ...i, quantity: newQuantity } : i
            )
          : state.cart.items.filter((i) => i.id !== productVariant.id);

      return {
        ...state,
        cart: {
          ...state.cart,
          totalQuantity: state.cart.totalQuantity - quantity,
          totalPrice: state.cart.totalPrice - price * quantity,
          items: newItems,
        },
      };
    }
    case REMOVE_FROM_CART: {
      const { cartItemId } = action.payload;
      const newItems = state.cart.items.filter(
        (item) => item.id !== cartItemId
      );
      const totalQuantity = newItems.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      const totalPrice = newItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      return {
        ...state,
        cart: {
          ...state.cart,
          items: newItems,
          totalQuantity,
          totalPrice,
        },
      };
    }
    case UPDATE_CART_ITEM: {
      const { cartItemId, quantity } = action.payload;
      let newItems;
      if (quantity <= 0) {
        newItems = state.cart.items.filter((item) => item.id !== cartItemId);
      } else {
        newItems = state.cart.items.map((item) =>
          item.id === cartItemId ? { ...item, quantity } : item
        );
      }
      const totalQuantity = newItems.reduce((sum, i) => sum + i.quantity, 0);
      const totalPrice = newItems.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
      return {
        ...state,
        cart: {
          ...state.cart,
          items: newItems,
          totalQuantity,
          totalPrice,
        },
      };
    }
    case UPDATE_TOTAL_PRICE_CART:
      return {
        ...state,
        cart: {
          ...state.cart,
          totalPrice: action.payload,
        },
      };
    case CLEAR_CART:
      return {
        ...state,
        cart: {
          id: "",
          totalQuantity: 0,
          totalPrice: 0,
          items: [],
        },
      };

    default:
      return state;
  }
};
export default cartReducer;
