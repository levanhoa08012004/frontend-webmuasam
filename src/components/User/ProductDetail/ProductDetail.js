import {  useNavigate, useParams } from "react-router-dom";
import {
  getProductById,
  getVariant,
} from "../../../services/apiServices";
import { useEffect, useState } from "react";
import { Carousel } from "react-bootstrap";
import ColorBox from "../ColorBox";
import _ from "lodash";
import "./ProductDetail.scss";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/action/cartAction";
import ListReviewProduct from "./ListReviewProduct";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [sizes, setSizes] = useState([]);
  const [colors, setColors] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0); // quản lý index slide
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchProductById = async (id) => {
    let res = await getProductById(id);
    console.log(res);
    if (res && res.data) {
      setProduct(res.data);
      if (res.data.images && res.data.images.length > 0) {
      }

      let color = _.chain(res.data.variants)
        .groupBy("color")
        .map((value, key) => ({ module: key, permission: value }))
        .value()
        .map((item) => item.module);
      setColors(color);
      let size = _.chain(res.data.variants)
        .groupBy("size")
        .map((value, key) => ({ module: key, permission: value }))
        .value()
        .map((item) => item.module);
      setSizes(size);
    } else {
      console.log("Fetch product by id failed:", res);
    }
  };
  useEffect(() => {
    if (size && color) {
      fetchVariant(product.id, size, color);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, color]);
  const fetchVariant = async (productId = product.id, size, color) => {
    try {
      const productVariant = await getVariant(productId, size, color);
      setSelectedVariant(productVariant.data);
    } catch (error) {
      setSelectedVariant(null);
      toast.error("Selected variant is not available");
    }
  };

  useEffect(() => {
    if (id) {
      fetchProductById(id);
    }
  }, [id]);
  const handleAddCart = () => {
    if (!size) {
      toast.error("Please select size");
      return;
    }
    if (!color) {
      toast.error("Please select color");
      return;
    }
    try{
      dispatch(
      addToCart(
        selectedVariant,
        quantity,
        product.price,
        product.images,
        product.name,
        navigate
      )
    );
    }catch(error){
      toast.info("Vui lòng đăng nhập!!!");
      navigate("/login");
    }
  };
  return (
    <div>
      <div className="product-detail-container">
        <div className="product-detail-image">
          <Carousel
            data-bs-theme="dark"
            fade
            activeIndex={activeIndex}
            onSelect={(selectedIndex) => setActiveIndex(selectedIndex)}
          >
            {product.images && product.images.length > 0 ? (
              product.images.map((img, index) => (
                <Carousel.Item key={index}>
                  <img
                    className="d-block w-90"
                    src={`data:image/jpeg;base64,${img}`}
                    alt={`slide-${index}`}
                  />
                </Carousel.Item>
              ))
            ) : (
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="/default-image.jpg"
                  alt="default"
                />
              </Carousel.Item>
            )}
          </Carousel>
          <div className="product-list-images">
            {product.images && product.images.length > 0 ? (
              product.images.map((img, index) => (
                <img
                  key={index}
                  className={`d-block w-100 ${
                    activeIndex === index ? "active" : ""
                  }`}
                  src={`data:image/jpeg;base64,${img}`}
                  alt={`slide-${index}`}
                  onClick={() => setActiveIndex(index)} // khi click đổi slide
                />
              ))
            ) : (
              <img
                className="d-block w-100"
                src="/default-image.jpg"
                alt="default"
              />
            )}
          </div>
        </div>
        <div className="product-detail-info">
          <h2>{product.name}</h2>
          <span className="product-star">
            <span className="total-star">{product.totalStar}</span>
            <span style={{ color: "yellow" }}>★★★★★ </span> |
            <span className="quantity-review">
              {product.quantityReview || 0}{" "}
              <span style={{ color: "#333" }}>Đánh giá </span>
            </span>
          </span>{" "}
          <p className="product-detail-price">Giá: {product.price ? product.price.toLocaleString("en-US"): 0} đ</p>
          <p className="product-detail-description">
            <strong>Mô tả sản phẩm:</strong> {product.description}
          </p>
          <div className="product-detail-variants">
            <div className="product-detail-variant">
              <label htmlFor="size-select">Size:</label>
              <div className="product-size">
                {sizes.map((s, index) => (
                  <div
                    key={index}
                    className={`size-item ${s === size ? "active" : ""}`}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="product-detail-variant">
              <label htmlFor="color-select">Color:</label>
              <div className="product-size">
                {colors &&
                  colors.map((c, index) => (
                    <ColorBox
                      className={`color-item ${c === color ? "active" : ""}`}
                      key={index}
                      color={c}
                      onClick={() => setColor(c)}
                    />
                  ))}
              </div>
            </div>
            <div className="product-detail-variant">
              <label htmlFor="quantity-input">Quantity:</label>
              <div className="quantity-control">
                <button
                  type="button"
                  className="btn-qty"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <input
                  type="number"
                  id="quantity-input"
                  min="1"
                  max={product.quantity || 1}
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Math.min(
                        Math.max(1, Number(e.target.value)),
                        product.quantity || 1
                      )
                    )
                  }
                />
                <button
                  type="button"
                  className="btn-qty"
                  onClick={() =>
                    setQuantity(Math.min(quantity + 1, product.quantity || 1))
                  }
                >
                  +
                </button>
              </div>
              <span>
                (Available:{" "}
                {selectedVariant
                  ? selectedVariant.stockQuantity
                  : "chọn màu và size"}
                )
              </span>
            </div>
          </div>
          <button className="btn-add-to-cart" onClick={() => handleAddCart()}>
            Add to Cart
          </button>
        </div>
      </div>
      <ListReviewProduct
        limit={20}
        usePagination={true}
        productId={product.id}
      />
    </div>
  );
}

export default ProductDetail;
