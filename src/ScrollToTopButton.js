import { useEffect, useState } from "react";
import { FaChevronUp } from "react-icons/fa";


export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    visible && (
      <button
        onClick={scrollToTop}
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          backgroundColor: "#333",
          color: "white",
          border: "none",
          borderRadius: "50%",
          width: "45px",
          height: "45px",
          fontSize: "20px",
          cursor: "pointer",
          zIndex: 9999,
        }}
      >
        <FaChevronUp style={{
          position: "absolute",
          right:"12px",
          bottom:"13px",
        }}/>

      </button>
    )
  );
}
