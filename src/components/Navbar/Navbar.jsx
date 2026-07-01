import React from 'react';
import './Navbar.css';
import phoneIcon from  '../../assets/Rectangle (Stroke).png';
import chatIcon from  '../../assets/Chat.svg';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header className="main-header">
      <div className="header-container header-row">
        
      
        <a href="/" className="header-logo">
          CREATE<span>X</span>
        </a>
        
      
        <nav className="header-nav">
          <Link to={"/about"} className="nav-item">About Us</Link>
          <Link to={"/services"} className="nav-item">Services</Link>
          <a href="/work" className="nav-item">Work</a>
          <Link to={"/news"}  className="nav-item">News</Link>
          <Link to={"/contacts"} className="nav-item">Contacts</Link>
        </nav>
        
        
        <div className="header-contacts">
          <div className="contact-box">
            
           
            <img src={phoneIcon} alt="Phone" className="contact-icon-img" />
            
            <div className="contact-meta">
              <span className="contact-title">Call us</span>
              <a href="tel:4055550128" className="contact-link">
                (405) 555-0128
              </a>
            </div>
          </div>
          
          <div className="contact-box">
            
            
            <img src={chatIcon} alt="Chat" className="contact-icon-img" />
            
            <div className="contact-meta">
              <span className="contact-title">Talk to us</span>
              <a href="mailto:hello@createx.com" className="contact-link">
                hello@createx.com
              </a>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;