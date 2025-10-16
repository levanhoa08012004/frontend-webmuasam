import { useEffect, useRef, useState } from "react";
import BestSelling from "../BestSelling";
import { getAllCategories } from "../../../services/apiServices";
import "./BestSellerPage.scss";
import VoucherHome from "../Home/VoucherHome/VoucherHome";

function BestSellerPage({ minValue = 0, maxValue = 3000000 }) {
  const [sort, setSort] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [min, setMin] = useState(minValue);
  const [max, setMax] = useState(maxValue);

  const minRef = useRef(null);
  const maxRef = useRef(null);
  const trackRef = useRef(null);

  // Fetch categories
  useEffect(() => {
    const fetchGetAllCategory = async () => {
      let res = await getAllCategories();
      if (res && res.data && res.data.result) {
        setCategories(res.data.result);
      }
    };
    fetchGetAllCategory();
  }, []);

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

  const handleSortChange = (e) => setSort(e.target.value);
  const handleCategoryChange = (e) =>
    setSelectedCategory(Number(e.target.value));

  return (
    <div className="bestseller-page">
      <VoucherHome/>
      <h2 className="title-bestseller">BEST SELLER</h2>

      <div className="bestseller-sort" style={{ display:"none" }}>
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

      <div className="bestseller-content">
        <div className="bestseller-category">
          <div className="title"><span>Danh mục:</span></div>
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

        <div className="best-seller-container">
          <BestSelling
            limit={10}
            usePagination={true}
            sort={sort}
            categoryId={selectedCategory}
            minPrice={min}
            maxPrice={max}
          />
        </div>
      </div>
    </div>
  );
}

export default BestSellerPage;
