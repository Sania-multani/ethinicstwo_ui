import React, { useState } from 'react'
import { FaBolt, FaShoppingCart } from "react-icons/fa";
import { Offcanvas, Nav } from "react-bootstrap";
import { FaSearch, FaShoppingBag, FaUser } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Header = () => {

      const [show, setShow] = useState(false);
    
      const handleClose = () => setShow(false);
      const handleShow = () => setShow(true);

      const[search, setSearch]=useState(false)
   

    const handleSearch = () =>{
        setSearch(!search)
    }




     const cartItems = [
  {
    id: 1,
    name: "Stunning Shirt",
    price: 49.99,
    quantity: 2,
    image: "assets/images/ethi22.jpg", // Replace with real image
  },
  {
    id: 2,
    name: "Stunning Shirt",
    price: 89.99,
    quantity: 1,
    image: "assets/images/ethi23.jpg", // Replace with real image
  },
];


    const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>


   


      <div className="announcement-bar">
            <div className="scrolling-text">
              <span><FaBolt className="icon" /> Free Shipping on Orders over Rs.140</span>
              <span><FaBolt className="icon" /> Clearance Sale Event: Up to 50% Off Select Items!</span>
              <span><FaBolt className="icon" /> Best special offers every week 40% Off! Free delivery!</span>
            </div>
          </div>
    
    
    
            
    
          {/* Header */}
          <header className="navbar-custom d-flex align-items-center justify-content-between">
            {/* Logo */}
            <div className="logo">
              <img
                src="assets/images/ethi3.png"
                alt="logo"
                className="custom-logo"
              />
            </div>
    
            {/* Desktop Menu */}
            <nav className="nav-links d-none d-lg-block">
              <ul className="d-flex align-items-center gap-4 mb-0">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/shop">Shop</Link></li>
                <li><Link to="/about">About Us</Link></li>
               <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/blog">Blog</Link></li>
              </ul>
            </nav>
    
            {/* Icons */}
            <div className="nav-icons d-flex align-items-center gap-3  ">
              <FaSearch className="icon d-none d-lg-block"   style={{ cursor: "pointer" }} onClick={handleSearch}/>
              {/* <FaShoppingBag className="icon d-none d-lg-block" /> */}
              <button class="btn " type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">     <FaShoppingBag className="icon d-none d-lg-block" /></button>
             <Link to="/login"> <FaUser className="icon d-none d-lg-block" /></Link>
    
              {/* Hamburger (visible only on mobile) */}
              <div className="hamburger d-lg-none" onClick={handleShow}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </header>
    
          {/* Offcanvas Menu for Mobile */}
          <Offcanvas id="mainOffcanvas" show={show} onHide={handleClose} placement="start">
            <Offcanvas.Header closeButton>
              <Offcanvas.Title>
                <img
                  src="assets/images/ethi3.png"
                  alt="logo"
                  className="offcanvas-logo"
                />
              </Offcanvas.Title>
            </Offcanvas.Header>
    
            <Offcanvas.Body>
              <Nav className="flex-column text-center">
                <Nav.Link href="/">Home</Nav.Link>
                <Nav.Link href="/shop">Shop</Nav.Link>
                <Nav.Link href="/about">About Us</Nav.Link>
                <Nav.Link href="/contact">Contact</Nav.Link>
                <Nav.Link href="/blog">Blog</Nav.Link>
                <div className='d-flex gap-5  justify-content-center align-item-center '>
                  {/* <FaSearch className="icon " /> */}
                  {/* <FaShoppingBag className="icon " /> */}
                   <button class="btn " type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasRight" aria-controls="offcanvasRight">     <FaShoppingBag className="icon " /></button>
                  <Link to="/login"><FaUser className="icon" /></Link>
                </div>
              </Nav>
            </Offcanvas.Body>
          </Offcanvas>
    



     {search && (
    <div className='search-overlay'>
        <div  className='search-box'> 
        <button type="text"  className='custom-cros-btn' onClick={()=>setSearch(false)}>X</button>         
        <input type="text" className='custom-input-search' placeholder='search.....'></input>
        </div>
    </div>
   )}
    



       <div className="offcanvas offcanvas-end" tabIndex="-1" id="offcanvasRight" aria-labelledby="offcanvasRightLabel">
  <div className="offcanvas-header">
    <h5 className="offcanvas-title" id="offcanvasRightLabel">Cart Page</h5>
    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
  </div>
  <div class="offcanvas-body">
   {/* Sample Cart Items */}
            {cartItems.map((item) => (
            <div className="cart-item d-flex mb-3" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                className="cart-img me-3"
              />
              <div className="flex-grow-1">
                <h6 className="mb-1">{item.name}</h6>
                <p className="mb-0 text-muted">
                  Qty: {item.quantity} × Rs.{item.price.toFixed(2)}
                </p>
                <p className="mb-0 fw-bold">
                  Total: Rs.{(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <button className="cstm-cros-btn">
                x
              </button>
            </div>
          ))}

          <hr />
          <h5 className="text-end">Grand Total: Rs.{total.toFixed(2)}</h5>
         <Link to="/cart">
          <button className="btn cstm-check-cart w-100 p-2 mt-3">Checkout</button>
          </Link>
  </div>
</div>
    
    </>
  )
}

export default Header