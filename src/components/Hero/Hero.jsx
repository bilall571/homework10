import React, { useState } from 'react';
import './Hero.css';
import heroBgImage from '../../assets/d30cd0909244cd6a3be94089053b70a898e7e451.jpg';

const Hero = () => {
  const backgroundStyle = {
    backgroundImage: `linear-gradient(rgba(30, 33, 44, 0.6), rgba(30, 33, 44, 0.6)), url(${heroBgImage})`
  };

  return (

    <section className="hero-section" style={backgroundStyle}>
      <div className="hero-container">

        <button className="slider-arrow arrow-left" aria-label="Previous slide">←</button>
        <button className="slider-arrow arrow-right" aria-label="Next slide">→</button>

        <div className="hero-content">
          <h1 className="hero-title">
            CREATE<span>X</span><br />
            CONSTRUCTION
          </h1>

          <p className="hero-description">
            Cras ultrices leo vitae non viverra. Fringilla nisi quisque consequat,
            dignissim vitae proin ipsum sed. Pellentesque nec turpis purus eget
            pellentesque integer ipsum elementum felis.
          </p>

          <div className="hero-actions">
            <button className="hero-btn btn-outline">LEARN MORE ABOUT US</button>
            <button className="hero-btn btn-solid">SUBMIT REQUEST</button>
          </div>
        </div>

        <div className="hero-pagination">
          <div className="pagination-item active">
            <span className="page-num">01</span>
          </div>
          <div className="pagination-item">
            <span className="page-num">02</span>
          </div>
          <div className="pagination-item">
            <span className="page-num">03</span>
          </div>
          <div className="pagination-item">
            <span className="page-num">04</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;