import { combineReducers } from 'redux';
import userReducer from './userReducer'; // Assuming you have a userReducer for handling user state
import cartReducer from './cartReducer';

const rootReducer = combineReducers({
    user: userReducer, 
    cart: cartReducer,
});

export default rootReducer;