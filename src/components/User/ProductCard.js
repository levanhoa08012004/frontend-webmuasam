import { useState } from "react";
import { Card } from "react-bootstrap";
import "./ProductCard.scss";
import { useNavigate } from "react-router-dom";

function ProductCard(props) {
  const navigate = useNavigate(); // <-- hook navigate

  const [mainImage, setMainImage] = useState(
    props.product.images && props.product.images.length > 0
      ? `data:image/jpeg;base64,${props.product.images[0]}`
      : "/default-image.jpg"
  );
  const handleClickCard = () => {
    navigate(`/product/${props.product.id}`); // <-- chuyển trang theo product id
  };
  
  return (
    <Card key={props.product.id}  className="clickable-card" style={{cursor:"pointer"}}>
      <Card.Img onClick={handleClickCard} className="card-img-fixed" variant="top" src={mainImage} />
      <Card.Body >
        <Card.Title onClick={handleClickCard} className="product-name">{props.product.name}</Card.Title>
        <Card.Text onClick={handleClickCard} className="price">
          <div className="icon-money">đ</div>

          {props.product.price.toLocaleString("en-US")}
        </Card.Text>
        <div className="thumbnail-container">
          {props.product.images &&
            props.product.images.map((img, index) => (
              <img
                key={index}
                src={`data:image/jpeg;base64,${img}`}
                alt={`thumb-${index}`}
                className={`thumbnail ${
                  mainImage === `data:image/jpeg;base64,${img}` ? "active" : ""
                }`}
                onClick={() => setMainImage(`data:image/jpeg;base64,${img}`)}
              />
            ))}
        </div>
        <Card.Text onClick={handleClickCard} className="quantity">
          Số lượng còn lại: {props.product.quantity}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
