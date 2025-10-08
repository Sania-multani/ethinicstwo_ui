import React from 'react'
import { FaFacebookF, FaInstagram, FaXTwitter, FaYoutube, FaPinterestP } from "react-icons/fa6";

const Contact = () => {
  return (
   <>
    <div   className='position-relative  container-fluid    mt-4 '>
     <p   className='custom-contact-text-heading  border-top border-bottom'>CONTACTS</p>
    </div> 




     <section className="contact-section container">
      <div className="row g-4">
        {/* Left side - Form */}
        <div className="col-lg-8">
          <h2 className="contact-title">Send A Message</h2>
          <p className="contact-subtitle">
            If You’ve Got Great Products Your Making Or Looking To Work With Us Then Drop Us A Line.
          </p>
          <form className="contact-form">
            <div className="row">
              <div className="col-md-6 mb-3">
                <input type="text" placeholder="Your Name *" className="form-control" />
              </div>
              <div className="col-md-6 mb-3">
                <input type="email" placeholder="Your Email *" className="form-control" />
              </div>
            </div>
            <div className="mb-3">
              <input type="tel" placeholder="Number Phone *" className="form-control" />
            </div>
            <div className="mb-3">
              <textarea
                rows="5"
                placeholder="Your Message *"
                className="form-control"
              ></textarea>
            </div>
            <button type="submit" className="btn custom-contact-btn-sec">
              Send Message
            </button>
          </form>
        </div>

        {/* Right side - Info */}
        <div className="col-lg-4 contact-info">
          <h5>Address</h5>
          <p>
           KD-3, Pitampura, New Delhi-110034 
          </p>

          <h5>Information</h5>
          <p>mail@axepertexhibits.com<br />+91 11-43220041/35503501</p>

          <h5>Follow Us:</h5>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaPinterestP /></a>
          </div>

          <h5>Open Hours</h5>
          <p>
            Monday to Friday 8am to 5pm,<br />
          </p>
        </div>
      </div>
    </section>


    <div className='container  mb-5 '>
        <iframe src="https://www.google.com/maps/embed?pb=!1m12!1m8!1m3!1d85326.576651073!2d77.092979!3d28.6723666!3m2!1i1024!2i768!4f13.1!2m1!1sKD-3%2C%20Third%20Floor%2C%20near%20Kohat%20Enclave%20metro%20station%2C%20Delhi%20-%20110034!5e1!3m2!1sen!2sin!4v1759907653437!5m2!1sen!2sin" width="100%" height="300px" className=" custom-map-design"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>

    </div>
   
   </>
  )
}

export default Contact