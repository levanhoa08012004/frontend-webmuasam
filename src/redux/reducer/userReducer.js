import {
  FETCH_USER_LOGIN_SUCCESS,
  FETCH_USER_LOGOUT,
  UPDATE_ACCESS_TOKEN,
} from "../action/userAction";

const INITIAL_STATE = {
  account: {
    access_token: "",
    refresh_token: "",
    username: "",
    image: "",
    role: "",
  },
  isAuthentication: false,
};

const userReducer = (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case FETCH_USER_LOGIN_SUCCESS:
      return {
        ...state,
        account: {
          access_token: action?.payload?.data?.access_token,
          refresh_token: action?.payload?.data?.user?.refresh_token,
          username: action?.payload?.data?.user?.name,
          image: action?.payload?.data?.user?.image,
          role: action?.payload?.data?.user?.role,
        },
        isAuthentication: true,
      };
    case UPDATE_ACCESS_TOKEN:
      return {
        ...state,
        account: {
          ...state.account,
          access_token: action.payload,
        },
      };
    case FETCH_USER_LOGOUT:
      return INITIAL_STATE;
    default:
      return state;
  }
};

export default userReducer;
