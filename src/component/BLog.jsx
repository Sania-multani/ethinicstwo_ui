import React from 'react'
import { Container, Row, Col } from "react-bootstrap";

const BLog = () => {

     const posts = [
    {
      img: "assets/images/ethi47.png",
      date: "APRIL 23, 2023",
      title: "Summer Collections",
      desc: "Summer is just around the corner, which means it’s time to update our wardrobes with the latest fashion trends.",
      category: "NEWS",
    },
    {
      img: "assets/images/ethi45.png",
      date: "APRIL 23, 2023",
      title: "Best Gifts for Holidays",
      desc: "The holiday season is a time for joy, celebration, and giving. Finding the perfect gift for your loved ones can be a challenge.",
      category: "DISCOUNTS",
    },
    {
      img: "assets/images/ethi44.png",
      date: "APRIL 23, 2023",
      title: "Gigi Hadid Show Our New Luxury Collection",
      desc: "Fashion icon Gigi Hadid has once again taken the fashion world by storm with her latest collection.",
      category: "PROMO",
    },
      {
      img: "assets/images/ethi44.png",
      date: "APRIL 23, 2023",
      title: "Gigi Hadid Show Our New Luxury Collection",
      desc: "Fashion icon Gigi Hadid has once again taken the fashion world by storm with her latest collection.",
      category: "PROMO",
    },
  ];


  return (
    <>
    
     <div   className='position-relative  container-fluid    mt-4 '>
     <p   className='custom-contact-text-heading  border-top border-bottom'>BLOG</p>
    </div> 


     <section className="blog-section py-5">
      <Container>
        <Row className="g-0  ">
          {posts.map((post, index) => (
            <Col lg={4} md={6} sm={12} key={index}   className='border border-dark p-3'>
              <div className="blog-card">
                <div className="blog-img">
                  <img src={post.img} alt={post.title} className="img-fluid" />
                  <div className="overlay-icon">
                    <i className="bi bi-play-circle"></i>
                  </div>
                </div>
                <div className="blog-content">
                  <span className="blog-date">{post.date}</span>
                  <h4 className="blog-title">{post.title}</h4>
                  <p className="blog-desc">{post.desc}</p>
                  <span className="blog-category">{post.category}</span>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
    
    </>
  )
}

export default BLog