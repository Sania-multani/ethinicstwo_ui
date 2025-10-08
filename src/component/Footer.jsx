import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaVimeoV } from "react-icons/fa";
import { FaHome, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <>
    
     <footer className="footer">
              <div className="footer-container">
                {/* About Us */}
                <div className="footer-column">
                  <h3>About Us</h3>
                  <p>
                    We are a team of designers and developers that create high quality
                    wordpress, shopify, Opencart
                  </p>
                  <div className="social-icons">
                    <a href="#"><FaFacebookF /></a>
                    <a href="#"><FaTwitter /></a>
                    <a href="#"><FaLinkedinIn /></a>
                    <a href="#"><FaYoutube /></a>
                    <a href="#"><FaVimeoV /></a>
                  </div>
                </div>
        
                {/* Contact Us */}
                <div className="footer-column">
                  <h3>Contact Us</h3>
                  <p><FaHome className="icon"/> Your address goes here</p>
                  <p><FaEnvelope className="icon"/> example@example.com</p>
                  <p><FaPhone className="icon"/> 123 123 456 789</p>
                </div>
        
                {/* Information */}
                <div className="footer-column">
                  <h3>Information</h3>
                  <ul>
                    <li><a href="#">Terms & Conditions</a></li>
                    <li><a href="#">Payment Method</a></li>
                    <li><a href="#">Product Warranty</a></li>
                    <li><a href="#">Return Process</a></li>
                    <li><a href="#">Payment Security</a></li>
                  </ul>
                </div>
        
                {/* Newsletter */}
                <div className="footer-column">
                  <h3>Signup for newsletter</h3>
                  <form className="newsletter-form">
                    <input type="email" placeholder="email@example.com" />
                    <button type="submit">Subscribe</button>
                  </form>
                  <p>
                    Join over 1,000 people who get free and fresh content delivered
                    automatically each time we publish
                  </p>
                </div>
              </div>
        
               <div className="text-center  mt-lg-5">
                <p>All Right Reserved @2025 Axepert Exhibits Pvt. Ltd.</p>
            </div>
            </footer>
    
    </>
  )
}

export default Footer