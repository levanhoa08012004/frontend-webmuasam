export const FETCH_USER_LOGIN_SUCCESS = 'FETCH_USER_LOGIN_SUCCESS';
export const FETCH_USER_LOGOUT = 'FETCH_USER_LOGOUT';
export const UPDATE_ACCESS_TOKEN='UPDATE_ACCESS_TOKEN';

export const doLogin = (data)=> {
    return {
        type: FETCH_USER_LOGIN_SUCCESS,
        payload: data,
    };
}
export const doLogOut = ()=>{
    return {
        type: FETCH_USER_LOGOUT,
        payload:null,
    }
}
export const updateAccessToken = (newAccessToken) => {
  return {
    type: UPDATE_ACCESS_TOKEN,
    payload: newAccessToken,
  };
};