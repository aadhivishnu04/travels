import React, { useState } from "react";
import { FaRegBookmark, FaBookmark } from "react-icons/fa";
import "./Banner.css";

import img1 from "../assets/image1.jpg";

export default function Banner() {

  const [bookmark, setBookmark] = useState(false);

  return (
    <div className="banner">

      <img src={img1} className="banner-img" alt="banner" />

      <div className="overlay"></div>

      {/* INDIA TAG */}
      <span className="india-tag">INDIA 2026</span>

      {/* BUTTON */}
      <button className="read-btn">
        READ MORE
        <span className="arrow">➜</span>
      </button>

      {/* BOOKMARK */}
      <div
        className="bookmark"
        onClick={() => setBookmark(!bookmark)}
      >
        {bookmark ? <FaBookmark /> : <FaRegBookmark />}
      </div>

    </div>
  );
}