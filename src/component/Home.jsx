import React, { useState } from 'react'
import { FaBolt } from "react-icons/fa";
import { Offcanvas, Nav } from "react-bootstrap";
import { FaSearch, FaShoppingBag, FaUser } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaVimeoV } from "react-icons/fa";
import { FaHome, FaEnvelope, FaPhone } from "react-icons/fa";

const Home = () => {

  //  const [menuOpen, setMenuOpen] = useState(false);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);


  return (
    <>


       <div className='   d-lg-none d-block'>
              <div  className='search-box'> 
              {/* <button type="text"  className='custom-cros-btn'>X</button>          */}
              <input type="text" className='custom-input-search' placeholder='search.....'></input>
              </div>
          </div>
        
      <div className="slider-container   container  mt-lg-5">
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          loop={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="mySwiper"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className='row g-0'>
              <div className='col-lg-6 col-12  '>
                <img
                  src="assets/images/ethi.jpg"
                  alt="Slide 1"
                  className="slide-image"
                />
              </div>
              <div className='col-lg-6  col-12'>
                <img
                  src="assets/images/ethi1.jpg"
                  alt="Slide 1"
                  className="slide-image"
                />
              </div>
            </div>

          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className='row g-0'>
              <div className='col-lg-6  col-12'>
                <img
                  src="assets/images/ethi5.png"
                  alt="Slide 1"
                  className="slide-image"
                />
              </div>
              <div className='col-lg-6  col-12'>
                <img
                  src="assets/images/ethi4.png"
                  alt="Slide 1"
                  className="slide-image"
                />
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          {/* <SwiperSlide>
            <div className='row g-0'>
              <div className='col-lg-6'>
                <img
                  src="assets/images/ethi.jpg"
                  alt="Slide 1"
                  className="slide-image"
                />
              </div>
              <div className='col-lg-6'>
                <img
                  src="assets/images/ethi1.jpg"
                  alt="Slide 1"
                  className="slide-image"
                />
              </div>
            </div>
          </SwiperSlide> */}
        </Swiper>
      </div>




      <div  className='container  mt-lg-5' >
        <div  className='row'>
             <div className="col-lg-4 col-md-6 mb-4  col-12  mt-5  mt-lg-0">
  <div className="position-relative custom-img-wrapper">
    <img
      src="assets/images/ethi7.png"
      alt="Slide 1"
      className="img-fluid custom-img-baner"
    />
    <div className="custom-imag-text">
      <p className="custom-for-text">For Men</p>
      <p className="custom-for-wint">Winter Jackets</p>
      <button type="submit" className="custom-shop-btn">SHOP NOW</button>
    </div>
  </div>
</div>

              <div className="col-lg-4 col-md-6 mb-4 col-12">
  <div className="position-relative custom-img-wrapper">
    <img
      src="assets/images/ethi8.png"
      alt="Slide 1"
      className="img-fluid custom-img-baner"
    />
    <div className="custom-imag-text">
      <p className="custom-for-text">For Men</p>
      <p className="custom-for-wint">Winter Jackets</p>
      <button type="submit" className="custom-shop-btn">SHOP NOW</button>
    </div>
  </div>
</div>
              <div className="col-lg-4 col-md-6 mb-4 col-12">
  <div className="position-relative custom-img-wrapper">
    <img
      src="assets/images/ethi9.png"
      alt="Slide 1"
      className="img-fluid custom-img-baner"
    />
    <div className="custom-imag-text text-center">
      <p className="custom-for-text-of">50%</p>
      <p className="custom-for-wint-off ">OFF on Everything</p>
      <button type="submit" className="custom-shop-btn">SHOP NOW</button>
    </div>
  </div>
</div>
        </div>
      </div>


    <div  className='mt-lg-5  '>
      <p  className='custom-text-sec-latest'>Latest Arrivals</p>

    </div>


     <div  className='container  mt-lg-5'>
         <div className='row '>
           <div  className='col-lg-3  col-lg-6  col-12 '>
             <img src="assets/images/ethi12.jpg"  className='img-fluid custom-prodt-sec'/>
             <div  className=''>
             <p  className='custom-wo mt-lg-3 text-center'>Women's Oversized Sweatshirt</p>                
             <p className='custom-five text-center'>Rs.5000</p>
             <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
             </div> 
         
            </div>
             <div  className='col-lg-3  col-lg-6  col-12  mt-lg-0 mt-5'>
               <p  className='custom-wo text-center'>Women's Oversized Sweatshirt</p>
             <p className='custom-five text-center'>Rs.5000</p>
              <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
            

             <img src="assets/images/ethi13.jpg"  className='img-fluid w-100'/>
             
            </div>
             <div  className='col-lg-3  col-lg-6  col-12  mt-lg-5'>
             <img src="assets/images/ethi14.jpg"  className='img-fluid custom-prodt-sec'/>
             <div  className=''>
             <p  className='custom-wo mt-lg-3 text-center'>Women's Oversized Sweatshirt</p>                
             <p className='custom-five text-center'>Rs.5000</p>
             <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
             </div> 
         
            </div>
            <div  className='col-lg-3  col-lg-6  col-12   mt-lg-5 mt-5'>
               <p  className='custom-wo text-center'>Women's Oversized Sweatshirt</p>
             <p className='custom-five text-center'>Rs.5000</p>
              <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
            

             <img src="assets/images/ethi15.jpg"  className='img-fluid w-100'/>
             
            </div>
         </div>
     </div>




        <div  className='mt-lg-5  mb-lg-5'>
          <p  className='custom-text-sec-latest'>Trending Collection</p>
        </div>
       <div  className='container  mt-lg-5  mb-lg-5'>
         <div className='row  border border-dark'>
           <div  className='col-lg-3   col-12  border border-dark'>
             <img src="assets/images/ethi21.jpg"  className='img-fluid custom-prodt-sec'/>
             <p  className='custom-wo-trend mt-lg-3  text-center '>Linen Dress With  Back Opening Dress</p>
             {/* <p className='custom-five'>Rs.5000</p> */}
             <p  className='custom-shop-btn-trend  text-center'>ADD TO CART</p>
            </div>
             <div  className='col-lg-3    col-12 gap-3 border border-dark'>
             <img src="assets/images/ethi22.jpg"  className='img-fluid '/>
             <p  className='custom-wo-trend mt-lg-3  text-center '>Linen Dress With  Back Opening Dress</p>
             {/* <p className='custom-five'>Rs.5000</p> */}
             <p  className='custom-shop-btn-trend  text-center'>ADD TO CART</p>
            </div>
             <div  className='col-lg-3   col-12 border border-dark'>
             <img src="assets/images/ethi18.jpg"  className='img-fluid'/>
              <p  className='custom-wo-trend mt-lg-3  text-center '>Linen Dress With  Back Opening Dress</p>
             {/* <p className='custom-five'>Rs.5000</p> */}
             <p  className='custom-shop-btn-trend  text-center'>ADD TO CART</p>
            </div>
             <div  className='col-lg-3   col-12 border border-dark'>
             <img src="assets/images/ethi23.jpg"  className='img-fluid'/>
             <p  className='custom-wo-trend mt-lg-3  text-center '>Linen Dress With  Back Opening Dress</p>
             {/* <p className='custom-five'>Rs.5000</p> */}
             <p  className='custom-shop-btn-trend  text-center'>ADD TO CART</p>
            </div>
         </div>
     </div>



     <div  className="custom-parlx-image-swction">

     </div>




  <div  className='mt-lg-5'>
          <p  className='custom-text-sec-latest'>Collection</p>
        </div>

     <div  className='container mt-lg-5' >
          <div className='row border border-dark g-0'>
            <div className='col-lg-3 border border-dark  col-sm-6 col-12'>
              <div className='position-relative'>
               <img src="assets/images/ethi29.jpg" className='img-fluid'/>
               <div  className='collection-overlay'>
                  <p className='custom-text-col'>Womens Wear</p>
               </div>
               </div>
            </div>
            <div className='col-lg-3  border border-dark  col-sm-6 col-12'>
              <div className='position-relative'>
               <img src="assets/images/ethi30.jpg" className='img-fluid'/>
                <div  className='collection-overlay'>
                  <p className='custom-text-col'>Men's Wear</p>
               </div>
               </div>
            </div>
            <div className='col-lg-3 border border-dark col-sm-6 col-12'>
              <div  className='position-relative'>
               <img src="assets/images/ethi31.jpg" className='img-fluid'/>
                <div  className='collection-overlay'>
                  <p className='custom-text-col'>Kids Wear</p>
               </div>
               </div>
            </div>
            <div className='col-lg-3 border border-dark col-sm-6 col-12'>
              <div  className='position-relative'>
               <img src="assets/images/ethi32.jpg" className='img-fluid '/>
                <div  className='collection-overlay'>
                  <p className='custom-text-col'>Girls Wear</p>
               </div>
               </div>
            </div>
            </div>
     </div>
     
    </>
  )
}

export default Home