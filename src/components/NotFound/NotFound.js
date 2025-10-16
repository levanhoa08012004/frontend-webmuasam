function NotFound() {
    return ( <>
    <div className="notfound-container">
      <h1 className="notfound-title">404</h1>
      <p className="notfound-message">Xin lỗi, trang bạn tìm không tồn tại.</p>
      <a href="/" className="notfound-link">Quay về trang chủ</a>
    </div>
    </> );
}

export default NotFound;