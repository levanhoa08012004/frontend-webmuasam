import "./App.scss";
import { Outlet } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import ScrollToTopButton from "./ScrollToTopButton";

function App() {
  return (
    <div className="app-container">
      <div className="header-container">
        <Header />
      </div>
      <div className="main-container">
        <div className="sidenav-container"></div>
      </div>
      <div className="app-content">
        <Outlet />
      </div>
      <Footer/>
            <ScrollToTopButton />

    </div>
  );
}

export default App;
