import { useEffect, useRef, useState } from "react";
import { getAllCategories } from "../../../services/apiServices";
import "./ProductPage.scss";
import NewProducts from "../NewProducts";
import { useLocation, useNavigate } from "react-router-dom";
import { useDebounce } from "../../../hooks";
import VoucherHome from "../Home/VoucherHome/VoucherHome";

function ProductPage({ minValue = 0, maxValue = 3000000 }) {
    const location = useLocation();
  const navigate = useNavigate();
  const sortHome = location.state?.sort || "";
  const categoryId = location.state?.categoryId || "";
  const [sort, setSort] = useState(sortHome || "");
  const [selectedCategory, setSelectedCategory] = useState(categoryId);
  const [categories, setCategories] = useState([]);
  const [min, setMin] = useState(minValue);
  const [max, setMax] = useState(maxValue);

  const debouncedMin = useDebounce(min, 500);
  const debouncedMax = useDebounce(max, 500);
  const minRef = useRef(null);
  const maxRef = useRef(null);
  const trackRef = useRef(null);

  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const key = params.get("keyword");
    if (key) {
      setKeyword(key); // dùng keyword để filter
      // xóa query param khỏi URL
      navigate("/sell-product", { replace: true });
      setSelectedCategory("");
    }
  }, [location.search, navigate]);
  useEffect(() => {
    setSelectedCategory(location.state?.categoryId || "");
  }, [location.state?.categoryId]);
  // Fetch categories
  useEffect(() => {
    const fetchGetAllCategory = async () => {
      let res = await getAllCategories();
      if (res && res.data && res.data.result) {
        setCategories(res.data.result);
      }
    };
    fetchGetAllCategory();
  }, [location]);

  // Update track highlight
  const updateTrack = () => {
    if (!trackRef.current) return;
    const minPercent = ((min - minValue) / (maxValue - minValue)) * 100;
    const maxPercent = ((max - minValue) / (maxValue - minValue)) * 100;

    trackRef.current.style.background = `linear-gradient(to right, #ddd ${minPercent}%, #1e90ff ${minPercent}%, #1e90ff ${maxPercent}%, #ddd ${maxPercent}%)`;
  };

  useEffect(() => {
    updateTrack();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [min, max]);

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), max - 1);
    setMin(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), min + 1);
    setMax(value);
  };

  const handleSliderChange = (e) => {
    if (e.target.name === "min") handleMinChange(e);
    else handleMaxChange(e);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
  };
  const handleCategoryChange = (e) =>{
    setSelectedCategory(Number(e.target.value));
    setKeyword("");
  }


  return (
    <div className="product-page">
      <VoucherHome/>
      <div className="product-sort">
        <select name="sort" onChange={handleSortChange}>
          <option value="">Sắp xếp theo</option>
          <option value="price,asc">Giá: Thấp đến cao</option>
          <option value="price,desc">Giá: Cao đến thấp</option>
          <option value="name,asc">Tên: A đến Z</option>
          <option value="name,desc">Tên: Z đến A</option>
          <option value="createdAt,desc">Mới nhất</option>
          <option value="createdAt,asc">Cũ nhất</option>
        </select>
      </div>

      <div className="product-content">
        <div className="product-category">
          <div className="title">
            <span>Danh mục:</span>
          </div>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <label>
                  <input
                    type="radio"
                    name="category"
                    value={category.id}
                    checked={+selectedCategory === +category.id}
                    onChange={handleCategoryChange}
                  />
                  {category.name}
                </label>
              </li>
            ))}
          </ul>

          <div className="price-range">
            <div className="title">
              <span>Giá</span>
            </div>

            <div className="slider-container">
              {/* Track highlight */}
              <div className="slider-track" ref={trackRef}></div>
              <div>
                <label>Minimum</label>
                <input type="number" value={min} onChange={handleMinChange} />
              </div>
              {/* Min slider */}
              <input
                type="range"
                name="min"
                min={minValue}
                max={maxValue}
                value={min}
                onChange={handleSliderChange}
                ref={minRef}
              />
              {/* Max slider */}
              <input
                type="range"
                name="max"
                min={minValue}
                max={maxValue}
                value={max}
                onChange={handleSliderChange}
                ref={maxRef}
              />
            </div>

            <div className="input-container">
              <div>
                <label>Maximum</label>
                <input type="number" value={max} onChange={handleMaxChange} />
              </div>
            </div>
          </div>
        </div>

        <div className="product-container">
          <NewProducts
            limit={15}
            usePagination={true}
            sort={sort}
            categoryId={selectedCategory}
            minPrice={debouncedMin}
            maxPrice={debouncedMax}
            name={keyword}
          />
        </div>
      </div>
    </div>
  );
}

export default ProductPage;
