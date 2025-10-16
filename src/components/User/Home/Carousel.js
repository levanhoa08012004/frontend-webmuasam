import Carousel from 'react-bootstrap/Carousel';
import banner1 from "../../../assets/banner_10__ngang__custom_.jpg";
import banner2 from "../../../assets/banner_dong_gia_ngang__custom_.jpg";
import banner3 from "../../../assets/banner_tang_moc_khoa-01.jpg"
import "./Carousel.scss";


function DarkVariantExample() {
  return (
    <Carousel data-bs-theme="dark" fade >
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner1}
          alt="First slide"
        />
        
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner2}
          alt="Second slide"
        />
       
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={banner3}
          alt="Third slide"
        />
        <Carousel.Caption>
          
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default DarkVariantExample;