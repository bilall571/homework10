import React from "react";
import "./PromoVideo.css";

import heroImg from "../assets/image.png";

import iconLike from "../assets/Group.png";
import iconPaint from "../assets/ic-painting.svg";
import iconHelmet from "../assets/ic-helmet.svg";
import iconDesign from "../assets/Vector (1).png";

import ceoPhoto from "../assets/image67.jpg";
import signature from "../assets/Vector.png";

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container hero-wrapper">
          <div className="hero-content">
            <p className="breadcrumb">
              Homepage <span>/</span> About Us
            </p>

            <h1 className="title">ABOUT US</h1>

            <p className="desc">
              Createx Construction Bureau has been successfully operating
              in the USA construction market since 2000. We are proud to
              offer you quality construction and exemplary service.
            </p>
          </div>

          <img
            src={heroImg}
            alt="Buildings"
            className="hero-buildings"
          />
        </div>
      </section>

      <section className="stats">
       <div className="container grid">
          <div className="card">
            <img src={iconLike} alt="" />

            <span className="num">60%</span>

            <p>
              Clients on the recommendation
              <br />
              of friends
            </p>
          </div>

          <div className="card">
            <img src={iconPaint} alt="" />

            <span className="num">2400+</span>

            <p>
              Apartments
              <br />
              renovated
            </p>
          </div>

          <div className="card">
            <img src={iconHelmet} alt="" />

            <span className="num">670</span>

            <p>
              Qualified
              <br />
              specialists
            </p>
          </div>

          <div className="card">
            <img src={iconDesign} alt="" />

            <span className="num">150000+ m²</span>

            <p>
              Finishing work was carried
              <br />
              out
            </p>
          </div>
        </div>
      </section>

      <section className="ceo">
        <div className="container row">
          <img
            src={ceoPhoto}
            alt="CEO"
            className="ceo-img"
          />

          <div className="quote-box">
            <p className="quote">
              Dapibus nec vitae ante mattis. Aliquam phasellus ac dui augue
              in. Sed aliquet in egestas hac at proin sed quam. Etiam
              aliquet sagittis non, massa cum pulvinar. Et in leo, tempus
              purus vestibulum ut blandit et mi. Odio massa purus vel
              praesent arcu enim elit felis viverra.
            </p>

            <p className="quote second">
              Magna aliquam interdum mattis ipsum arcu. Elit odio elit
              viverra quis metus amet eleifend amet. Vet suspendisse
              faucibus tempor ipsum integer.
            </p>

            <div className="footer">
              <div className="footer-info">
                <h4>Courtney Alexander</h4>

                <span>
                  CEO — Createx Construction Bureau
                </span>
              </div>

              <img
                src={signature}
                alt="Signature"
                className="sign"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;