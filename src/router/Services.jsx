import React from 'react';
import './Services.css';
import heroImg from '../assets/image (1).png';
import constructionImg from '../assets/a2c92ac1132c180afa7a56ea53faa593d0eb8b1d.jpg';
import projectImg from '../assets/ac37a9f43ed3be2851da3fec1d9d5ebf154f224d.jpg';


const Services = () => {
  return (
    <div className="services-page">


      <section className="services-hero">
        <div className="container hero-wrapper">
          <div className="hero-content">
            <p className="breadcrumb">Homepage / Services</p>

            <h1 className="title">SERVICES</h1>

            <p className="desc">
              If you are looking for a full-service construction company,
              look to Createx Construction Bureau. We are doing our best
              to be a partner for all of your construction needs.
            </p>
          </div>

          <img
            src={heroImg}
            alt="Services"
            className="hero-image"
          />
        </div>
      </section>




      <section className="service-section">
        <div className="container service-row">
          <img src={constructionImg} className="service-img" alt="Construction" />

          <div className="service-content">
            <h2>Construction</h2>

            <p>
              Sapien, feugiat faucibus orci arcu, vulputate. Tristique varius
              consectetur vulputate arcu, scelerisque nisi, nibh. Enim semper id
              sodales ultricies sed ut ut augue. Mattis habitant venenatis,
              gravida posuere massa ac interdum.
            </p>

            <button>LEARN MORE</button>
          </div>
        </div>
      </section>


      <section className="service-section">
        <div className="container service-row reverse">

          <div className="service-content">
            <h2>Project Development</h2>

            <p>
              Volutpat tellus mauris sit sit. Posuere ut sit vestibulum amet viverra
              in. Est nulla lectus purus tincidunt massa tortor. Hendrerit vulputate
              elementum blandit massa vitae amet felis eget.
            </p>

            <button>LEARN MORE</button>
          </div>

          <img src={projectImg} className="service-img" alt="Project Development" />
        </div>
      </section>



    </div>
  );
};

export default Services;