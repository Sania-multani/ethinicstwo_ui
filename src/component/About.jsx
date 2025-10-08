import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";






const testimonials = [
  {
    id: 1,
    name: "KATRIN MCWELL",
    position: "FORBES",
    text: "The fashion shop has a diverse range of sizes and styles, which is great for all body types and tastes.",
    image: "assets/images/ethi41.png" // Replace with your image
  },
  {
    id: 2,
    name: "SARAH JONES",
    position: "VOGUE",
    text: "Their collection perfectly balances modern trends with timeless elegance. I absolutely love it!",
    image: "assets/images/ethi40.png"
  },
  {
    id: 3,
    name: "EMMA CLARK",
    position: "ELLE",
    text: "Amazing quality and fantastic service. This is my go-to fashion store for any occasion.",
    image: "assets/images/ethi38.png"
  }
];


const About = () => {
  return (
  <>
  

     <div   className='position-relative  container-fluid    mt-5 '>
    <img src="assets/images/ethi43.png"  alt="img-1"   className=' custom-image-about-banner'/>
    </div>  




      <section className="fashion-section container">
      <h1 className="fashion-heading">
        Fashion Is More Than Just Clothes
      </h1>
      <p className="fashion-subtext">
        It Is A Non-Verbal Language That Can Express Personality, Emotions, Social Status, 
        And Even Human Thoughts. In Essence, Time Is Always Between Two Streams: On One Side Is Beauty And…
      </p>
    </section>


    <div  className='container  mt-lg-5   mb-lg-5 mb-5'>
         <div  className='row'>
                <div  className='col-lg-8  col-12  col-sm-12'>
                      <div  className='row  g-0'>
                        <div className='col-lg-6   mt-lg-5  col-12  col-sm-12'>
                           <img src="assets/images/ethi34.png" alt="img-1"  className='img-fluid'/>
                        </div>

                          <div className='col-lg-6   col-12  col-sm-12'>
                           <img src="assets/images/ethi35.png" alt="img-1"  className='img-fluid'/>
                        </div>

                      </div>
                </div>


                <div  className='col-lg-4  col-12 col-sm-12'>
                  <div  className='custom-about-sec-one-text   mt-lg-5'>
                  <p>COMFORTABLE</p>
                   <p  className='custom-elegant-text'>Elegant without being burdensome</p>
                   <p>Minimalist fashion is a style that focuses on simplicity, sophistication, few unnecessary details…</p>
                   <button type="text"   className='custom-sho-now'>SHOP NOW</button>
                  </div>
                  </div>
         </div>
    </div>
    



     <section className="testimonial-section">
      <h2 className="testimonial-title">HAPPY CUSTOMERS</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop
        className="testimonial-slider"
      >
        {testimonials.map((t) => (
          <SwiperSlide key={t.id}>
            <div className="testimonial-card">
              <img src={t.image} alt={t.name} className="testimonial-image" />
              <p className="testimonial-text">{t.text}</p>
              <h4 className="testimonial-name">
                {t.name}, <span>{t.position}</span>
              </h4>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
    </>
  )
}

export default About