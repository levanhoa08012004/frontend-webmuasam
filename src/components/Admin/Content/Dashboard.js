import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";
import "./Dashboard.scss";
import {
  getDashboardByDay,
  getDashboardByMonth,
  getDashboardByYear,
} from "../../../services/apiServices";
import { toast } from "react-toastify";
import { FaUserFriends } from "react-icons/fa";
import { GrMoney } from "react-icons/gr";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { useSelector } from "react-redux";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function Dashboard() {
  const account = useSelector((state) => state.user.account);
  const isAuthenticate = useSelector((state) => state.user.isAuthentication);

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0)
    .toISOString()
    .split("T")[0];
  const [form, setForm] = useState({
    start: startOfMonth,
    end: endOfMonth,
    month: "",
    year: "",
  });
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalUsers: 0,
    totalOrders: 0,
    dataByDay: [],
  });
  useEffect(() => {
    if(account.role.name ==="SUPER_ADMIN" && isAuthenticate===true)
    fetchDashboardByDay(startOfMonth, endOfMonth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { start, end, month, year } = form;

    try {
      if (start && end) {
        // Ưu tiên lọc theo ngày
        await fetchDashboardByDay(start, end);
      } else if (month && !year) {
        toast.error("Vui lòng nhập năm khi chọn tháng!");
      } else if (month && year) {
        await fetchDashboardByMonth(month, year);
      } else if (year) {
        await fetchDashboardByYear(year);
      } else {
        toast.error("Vui lòng nhập khoảng ngày, hoặc tháng/năm, hoặc chỉ năm!");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Lỗi truy vấn");
      } else {
        toast.error(error.message || "Something went wrong");
      }
      console.error("Dashboard error:", error);
    }
  };

  const fetchDashboardByDay = async (start, end) => {
    const res = await getDashboardByDay(start, end);
    processData(res.data);
  };

  const fetchDashboardByMonth = async (month, year) => {
    const res = await getDashboardByMonth(month, year);
    processData(res.data);
  };

  const fetchDashboardByYear = async (year) => {
    const res = await getDashboardByYear(year);
    processData(res.data);
  };

  const processData = (data) => {
    const totalRevenue = data.reduce((sum, r) => sum + r.revenue, 0);
    const totalUsers = data.reduce((sum, r) => sum + r.userCount, 0);
    const totalOrders = data.reduce((sum, r) => sum + r.orderCount, 0);
    setStats({ totalRevenue, totalUsers, totalOrders, dataByDay: data });
  };

  const chartData = {
    labels: stats.dataByDay.map((r) => r.label),
    datasets: [
      {
        label: "Doanh thu",
        data: stats.dataByDay.map((r) => r.revenue),
        borderColor: "#4e79a7",
        backgroundColor: "rgba(78,121,167,0.2)",
        fill: true,
        tension: 0.4,
        pointRadius: 5,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Doanh thu" },
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: "#eee" } },
    },
  };

  return (
    <div>
    {isAuthenticate===true && account.role.name ==="SUPER_ADMIN" &&(<div className="dashboard-container">
      <form className="date-form" onSubmit={handleSubmit}>
        <div className="filter-group">
          <label>Từ ngày:</label>
          <input
            type="date"
            name="start"
            value={form.start}
            onChange={handleChange}
          />
          <label>Đến ngày:</label>
          <input
            type="date"
            name="end"
            value={form.end}
            onChange={handleChange}
          />
        </div>

        <div className="filter-group">
          <label>Tháng:</label>
          <select name="month" value={form.month} onChange={handleChange}>
            <option value="">--Chọn tháng--</option>
            {[...Array(12)].map((_, i) => (
              <option key={i + 1} value={i + 1}>
                Tháng {i + 1}
              </option>
            ))}
          </select>

          <label>Năm:</label>
          <input
            type="text"
            name="year"
            placeholder="VD: 2025"
            value={form.year}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Xem thống kê</button>
      </form>

      <div className="stats-box">
        <div className="stat-card">
          <GrMoney />
          <h3>Tổng doanh thu</h3>
          <p>{stats.totalRevenue ? stats.totalRevenue.toLocaleString("en-US") : 0}</p>
        </div>
        <div className="stat-card">
          <FaUserFriends />
          <h3>Tổng số người dùng</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="stat-card">
          <HiOutlineShoppingCart />
          <h3>Tổng số đơn hàng</h3>
          <p>{stats.totalOrders}</p>
        </div>
      </div>

      <div className="chart-box">
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>)}
    {isAuthenticate===true && account.role.name ==="SHIPPER" && (<div className="order-welcome"><div>Chào bạn đến với trang quản lý đơn hàng</div></div>)}
    </div>
  );
}

export default Dashboard;
