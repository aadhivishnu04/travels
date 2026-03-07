import React, { useState } from "react";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import "./Banner.css";
import img1 from "../assets/image1.jpg";

export default function Banner() {
  const [bookmark, setBookmark] = useState(false);

  return (
    <div className="banner">
      <img src={img1} className="banner-img" alt="banner" />

      <div className="overlay" />

      <span className="india-tag">INDIA 2026</span>

      <div className="banner-content">
        <h1 className="hero-title">
          30 Best Places to Visit in India in March 2026 | Travel Rethink Ways
        </h1>

        <button className="read-btn">
          READ MORE <span className="arrow">➜</span>
        </button>
      </div>

      <div className="bookmark" onClick={() => setBookmark(v => !v)}>
        {bookmark ? <FaBookmark /> : <FaRegBookmark />}
      </div>
    </div>
  );
}