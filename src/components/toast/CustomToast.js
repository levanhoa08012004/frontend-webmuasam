import React from "react";
import "./CustomToast.scss";

const CustomToast = ({ images, productVariant, price, quantity ,name}) => {
  return (
    <div className="toast-item">
      <img
        src={`data:image/jpeg;base64,${images[0]}`}
        alt={name}
      />
      <div className="toast-info">
        <b>{name}</b>
        <span>{productVariant.color}, {productVariant.size}</span>
        <span style={{color:"red"}}>{price} x {quantity} </span><br/><p style={{color:"green"}}>đã được thêm vào giỏ hàng!</p>
      </div>
    </div>
  );
};

export default CustomToast;
