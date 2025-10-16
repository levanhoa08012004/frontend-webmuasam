import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import "./Footer.scss";
import { TbMapPin } from "react-icons/tb";
import { FaPhone } from "react-icons/fa";
import { IoMailOpenOutline } from "react-icons/io5";



function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row>
          {/* Cột logo + giới thiệu */}
          <Col md={4} className="footer-section">
            <h3 className="footer-logo">FashionShop</h3>
            <p className="footer-description">
              Your go-to destination for trendy fashion and timeless style. 
              We bring the latest collections to inspire your everyday outfits.
            </p>
            <p className="footer-description">
              <TbMapPin className="icon"/><strong>Địa chỉ:</strong><br/>
                123 Fashion St, Style City, Country
                <br/>456 Trend Ave, Chic Town, Country
            </p>
            <p className="footer-description">
              <FaPhone className="icon"/><strong>Điện thoại:</strong><br/>0937473824<br/>0837473723<br/>0222003040
            </p>
            <p className="footer-description">
              <IoMailOpenOutline className="icon"/><strong>Email:</strong><br/>shopmall@gmail.
            </p>
          </Col>

          {/* Cột menu */}
          <Col md={4} className="footer-section">
            <h5>CHÍNH SÁCH</h5>
            <ul className="footer-links">
              <li><a href="/about">Chính sách đổi trả hàng</a></li>
              <li><a href="/products">Tra cứu đơn hàng</a></li>
              <li><a href="/bestseller-product">Hướng dẫn chọn size</a></li>
              <li><a href="/contact">Giao hàng & phí giao hàng</a></li>
              <li><a href="/products">Chính sách Khách hàng thân thiết</a></li>
              <li><a href="/bestseller-product">Chính sách bảo mật thông tin</a></li>
              <li><a href="/contact">Chính sách đại lý</a></li>
            </ul>
          </Col>

          {/* Cột social media */}
          <Col md={4} className="footer-section">
            <h5>THEO DÕI CHÚNG TÔI</h5>
            <div className="footer-social">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </Col>
        </Row>
        <Row>
          <Col className="footer-bottom">
            <p>© {new Date().getFullYear()} FashionShop. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
