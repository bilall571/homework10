import React from "react";
import "./Contacts.css";

import heroImg from "../assets/image-cover (1).png";
import contactImg from "../assets/image (23).jpg";

const Contacts = () => {
  return (
    <div className="contacts-page">

     
      <section className="contacts-hero">
        <div className="container hero-wrapper">

          <div className="hero-content">
            <p className="breadcrumb">Homepage / Contacts</p>

            <h1 className="title">CONTACTS</h1>

            <p className="desc">
              Contact us for all your construction needs.
              We always welcome questions and comments.
            </p>
          </div>

          <img
            src={heroImg}
            alt="Contacts"
            className="hero-img"
          />

        </div>
      </section>

     
      <section className="contact-section">

        <div className="container">

          <h2>Contact us</h2>

          <p className="subtitle">
            Please complete the form. Detailed information will help us
            to make a tuned offer.
          </p>

          <div className="contact-wrapper">

            <img
              src={contactImg}
              alt="Manager"
              className="contact-image"
            />

            <form className="contact-form">

              <div className="row">

                <div className="input-group">
                  <label>Name*</label>
                  <input
                    type="text"
                    placeholder="Your name"
                  />
                </div>

                <div className="input-group">
                  <label>I am interested in</label>

                  <select>
                    <option>Interior Design</option>
                    <option>Construction</option>
                    <option>Architecture</option>
                  </select>

                </div>

              </div>

              <div className="row">

                <div className="input-group">
                  <label>Phone*</label>

                  <input
                    type="text"
                    placeholder="Your phone number"
                  />
                </div>

                <div className="input-group">
                  <label>Location*</label>

                  <select>
                    <option>New York</option>
                    <option>London</option>
                    <option>Paris</option>
                  </select>

                </div>

              </div>

              <div className="row">

                <div className="input-group">
                  <label>Email</label>

                  <input
                    type="email"
                    placeholder="Your working email"
                  />
                </div>

                <div className="input-group">

                  <label>Preferred contact method</label>

                  <div className="radio-group">

                    <label>
                      <input
                        type="radio"
                        name="contact"
                        defaultChecked
                      />
                      Phone
                    </label>

                    <label>
                      <input
                        type="radio"
                        name="contact"
                      />
                      Email
                    </label>

                    <label>
                      <input
                        type="radio"
                        name="contact"
                      />
                      Viber
                    </label>

                  </div>

                </div>

              </div>

              <div className="input-group">

                <label>Message*</label>

                <textarea
                  rows="5"
                  placeholder="Your message"
                ></textarea>

              </div>

              <div className="bottom">

                <label className="checkbox">

                  <input type="checkbox" />

                  I agree to receive communications from Createx
                  Construction Bureau.

                </label>

                <button type="submit">
                  SEND REQUEST
                </button>

              </div>

            </form>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Contacts;