import React from "react";
import "./Carousel.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import banner1 from "./assets/banner.webp";
import banner2 from "./assets/banner2.avif";
import banner3 from "./assets/banner3.webp";

function Response() {
  return (
    <div
      id="Mycarousel"
      className="carousel slide"
      data-bs-ride="carousel"
    >
      {/* Indicators */}
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#Mycarousel"
          data-bs-slide-to="0"
          className="active"
        ></button>

        <button
          type="button"
          data-bs-target="#Mycarousel"
          data-bs-slide-to="1"
        ></button>

        <button
          type="button"
          data-bs-target="#Mycarousel"
          data-bs-slide-to="2"
        ></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        {/* Slide 1 */}
        <div className="carousel-item active">
          <img
            src={banner1}
            className="d-block w-100"
            alt="Slide 1"
          />

          <div className="overlay"></div>

          <div className="carousel-caption">
            <h1>Fresh Flowers</h1>
            <p>Beautiful blooms for every occasion</p>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item">
          <img
            src={banner2}
            className="d-block w-100"
            alt="Slide 2"
          />

          <div className="overlay"></div>

          <div className="carousel-caption">
            <h1>Premium Bouquets</h1>
            <p>Handcrafted with love and care</p>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item">
          <img
            src={banner3}
            className="d-block w-100"
            alt="Slide 3"
          />

          <div className="overlay"></div>

          <div className="carousel-caption">
            <h1>Same Day Delivery</h1>
            <p>Send happiness instantly</p>
          </div>
        </div>
      </div>

      {/* Previous Button */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#Mycarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      {/* Next Button */}
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#Mycarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
}

export default Response;