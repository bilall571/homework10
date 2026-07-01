import React from 'react';
import './News.css';

import heroImg from '../assets/image-cover.png';
import img1 from '../assets/f790d4c70754b4b09567fc11a79911e2c2ffce85.jpg';
import img2 from '../assets/de951fab2906520f42ee5a10307e0ed4bbb59aa9.jpg';
import img3 from '../assets/54c062a5b7601ffc81ee991b715323c017f14654.jpg';
import img4 from '../assets/f5138931435062af06a5aa3fbc3f0711a05fa456.jpg';
import img5 from '../assets/19bd3c4b4d0c1a00cca9f873635067b5edfcabb4.jpg';
import img6 from '../assets/6741a6c9858d2bde8eca6b975576c5a85b66522f.jpg';

const News = () => {
  return (
    <div className="news-page">

      {/* HERO SECTION */}
      <section className="news-hero">
        <div className="container hero-wrapper">
          
          <div className="hero-content">
            <p className="breadcrumb">Homepage / <span>News</span></p>
            <h1 className="title">NEWS</h1>
            <p className="desc">
              Stay tuned with our news, expert tips and articles.
            </p>
          </div>

          <img src={heroImg} alt="news hero" className="hero-img" />

        </div>
      </section>

      <section className="categories">
        <div className="container">

          <h2 className="cat-title">Categories</h2>

          <div className="cat-buttons">
            <button className="active">All News</button>
            <button>Company News</button>
            <button>Innovation</button>
            <button>Industry News</button>
            <button>Expert Tips</button>
            <button>Marketing</button>
          </div>

        </div>
      </section>

      <section className="news-grid">
        <div className="container grid">
          
          <div className="card">
            <img src={img1} alt="Climate Change Infrastructure" />
            <div className="card-content">
              <h3>How to Build Climate Change-Resilient Infrastructure</h3>
              <p className="meta">Industry News &nbsp;|&nbsp; June 24, 2020 &nbsp;|&nbsp; 4 comments</p>
              <p className="text">Ipsum aliquet nisi, hendrerit rhoncus quam tortor, maecenas faucibus. Tincidunt aliquet sit vel, venenatis nulla. Integer bibendum turpis convallis...</p>
            </div>
          </div>

          <div className="card">
            <img src={img2} alt="Construction Help" />
            <div className="card-content">
              <h3>How Construction Can Help Itself</h3>
              <p className="meta">Innovation &nbsp;|&nbsp; June 12, 2020 &nbsp;|&nbsp; No comments</p>
              <p className="text">Porta habitant vitae quam interdum. Leo viverra non volutpat rhoncus placerat vitae scelerisque. Rhoncus augue faucibus maecenas lacus...</p>
            </div>
          </div>

          <div className="card">
            <img src={img3} alt="Digger vs Excavator" />
            <div className="card-content">
              <h3>The Difference Between a Digger and an Excavator</h3>
              <p className="meta">Expert Tips &nbsp;|&nbsp; May 16, 2020 &nbsp;|&nbsp; No comments</p>
              <p className="text">Cras est nisl purus velit facilisi vitae, dolor. Lorem scelerisque integer duis et nulla lobortis cursus. Viverra erat sollicitudin praesent viverra...</p>
            </div>
          </div>

          <div className="card">
            <img src={img4} alt="Construction Tools" />
            <div className="card-content">
              <h3>Building Construction Hand Tools</h3>
              <p className="meta">Expert Tips &nbsp;|&nbsp; February 25, 2020 &nbsp;|&nbsp; 1 comment</p>
              <p className="text">Tellus quis aliquet volutpat nunc pulvinar donec sed sapien. Vitae elit id dolor, tristique massa. Fames lobortis orci rutrum bibendum integer...</p>
            </div>
          </div>

          <div className="card">
            <img src={img5} alt="Construction Trends" />
            <div className="card-content">
              <h3>Top 10 Construction Trends</h3>
              <p className="meta">Industry News &nbsp;|&nbsp; January 14, 2020 &nbsp;|&nbsp; No comments</p>
              <p className="text">Dignissim sed enim, eleifend morbi condimentum. Congue id quis vulputate dignissim eget. Ac ullamcorper nunc habitasse enim interdum platea...</p>
            </div>
          </div>

          <div className="card">
            <img src={img6} alt="Flooring Materials" />
            <div className="card-content">
              <h3>Types of Flooring Materials</h3>
              <p className="meta">Company News &nbsp;|&nbsp; December 1, 2019 &nbsp;|&nbsp; No comments</p>
              <p className="text">Maecenas donec lacinia nunc, quam sit magnis mauris. Neque bibendum et mauris, aenean. Vel arcu amet in sem parturient integer duis et nulla...</p>
            </div>
          </div>

        </div>
      </section>

      
      <section className="pagination">
        <div className="container">

          <div className="pages">
            <span className="active">1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
            <span className="arrow">→</span>
          </div>

        </div>
      </section>

    </div>
  );
};

export default News;