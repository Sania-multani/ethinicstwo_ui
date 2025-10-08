import React, { useState } from 'react'
import { FaFilter } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

const Shop = () => {

    const [showFilter, setShowFilter] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);

  const filters = [
    "CATEGORIES",
    "PRICE",
    "COLOR",
    "SIZE",
    "TEXTILE",
    "STYLE",
    "BRAND",
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };



  return (
      <>
      <div className="filter-bar container-fluid">
        <div className="filter-bar-content">
          <p className="filter-results">SHOWING 1–24 OF 64 RESULTS</p>

          <div className="filter-sorting">
            {/* <p>DEFAULT SORTING ▾</p> */}
            <button className="filter-btn" onClick={() => setShowFilter(true)}>
             FILTER
            </button>
          </div>
        </div>
      </div>

      {/* Offcanvas Sidebar */}
      <div className={`filter-offcanvas ${showFilter ? "open" : ""}`}>
        <div className="filter-header">
          <h5>Filter Options</h5>
          <IoMdClose className="close-icon" onClick={() => setShowFilter(false)} />
        </div>

        <div className="filter-body">
          {filters.map((filter, index) => (
            <div key={index} className="filter-item">
              <div
                className="filter-title"
                onClick={() => toggleAccordion(index)}
              >
                <span>{filter}</span>
                <span>{openIndex === index ? "−" : "+"}</span>
              </div>

              {openIndex === index && (
                <div className="filter-content">
                  <p>Filter options for {filter.toLowerCase()} will go here...</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Overlay */}
      {showFilter && <div className="filter-overlay" onClick={() => setShowFilter(false)}></div>}




        <div  className='mt-lg-5  mb-lg-5'>
          <p  className='custom-text-sec-latest'> Collection</p>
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
             {/* <div  className='col-lg-3  col-lg-6  col-12  mt-lg-5'>
             <img src="assets/images/ethi14.jpg"  className='img-fluid custom-prodt-sec'/>
             <div  className=''>
             <p  className='custom-wo mt-lg-3 text-center'>Women's Oversized Sweatshirt</p>                
             <p className='custom-five text-center'>Rs.5000</p>
             <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
             </div> 
         
            </div> */}
            {/* <div  className='col-lg-3  col-lg-6  col-12   mt-lg-5 mt-5'>
               <p  className='custom-wo text-center'>Women's Oversized Sweatshirt</p>
             <p className='custom-five text-center'>Rs.5000</p>
              <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
            

             <img src="assets/images/ethi15.jpg"  className='img-fluid w-100'/>
             
            </div> */}
         </div>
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

       <div  className='container  mt-lg-5   mb-lg-5'>
         <div className='row '>
           {/* <div  className='col-lg-3  col-lg-6  col-12 '>
             <img src="assets/images/ethi12.jpg"  className='img-fluid custom-prodt-sec'/>
             <div  className=''>
             <p  className='custom-wo mt-lg-3 text-center'>Women's Oversized Sweatshirt</p>                
             <p className='custom-five text-center'>Rs.5000</p>
             <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
             </div> 
         
            </div> */}
             {/* <div  className='col-lg-3  col-lg-6  col-12  mt-lg-0 mt-5'>
               <p  className='custom-wo text-center'>Women's Oversized Sweatshirt</p>
             <p className='custom-five text-center'>Rs.5000</p>
              <p  className='custom-shop-btn-product text-center'>SHOP NOW</p>
            

             <img src="assets/images/ethi13.jpg"  className='img-fluid w-100'/>
             
            </div> */}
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

      
      </>
  )
}

export default Shop