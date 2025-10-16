// ColorBox.jsx
import React from "react";

function ColorBox({ color, onClick, className, isSelected = false }) {
  // Mapping màu tiếng Việt -> CSS
  const colorMap = {
    đen: "black",
    xám: "gray",
    trắng: "white",
    đỏ: "red",
    vàng: "yellow",
    tím: "purple",
    hồng: "pink",
    nâu: "#67402bff",
    be: "beige",
    bạc: "silver",
    rêu: "olive",
  };

  // Đưa về chữ thường để so sánh
  const normalizedColor = color.toLowerCase().trim();

  let cssColor = "gray"; // Mặc định

  // Xử lý các màu bắt đầu bằng "xanh"
  if (normalizedColor.startsWith("xanh")) {
    if (normalizedColor.includes("dương")) cssColor = "#499becff";
    else if (normalizedColor.includes("than")) cssColor = "#003366";
    else if (normalizedColor.includes("lá")) cssColor = "green";
    else cssColor = "blue";
  } else {
    cssColor = colorMap[normalizedColor] || "gray";
  }

  const boxStyle = {
    width: "50px",
    height: "50px",
    backgroundColor: cssColor,
    borderRadius: "25px",
    cursor: "pointer",
    border: isSelected ? "3px solid #ff811aff" : "1px solid #e9e9e9ff", // border nổi bật khi chọn
    boxSizing: "border-box",
  };

  return <div className={className} onClick={onClick} style={boxStyle}></div>;
}

export default ColorBox;
