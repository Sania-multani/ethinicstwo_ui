import React from "react";
import { motion } from "framer-motion";
import { FaUserAlt, FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className="ethnic-bg d-flex align-items-center justify-content-center vh-100">
      <motion.div
        className="login-card p-4 p-md-5 shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="text-center mb-4">
          <h1 className="brand-name">EthnicAura</h1>
          <p className="tagline">Elegance in every thread ✨</p>
        </div>

        <form>
          <div className="form-group position-relative mb-3">
            {/* <FaUserAlt className="input-icon" /> */}
            <input
              type="text"
              placeholder="Username"
              className="   form-control custom-input"
            />
          </div>

          <div className="form-group position-relative mb-4">
            {/* <FaLock className="input-icon" /> */}
            <input
              type="password"
              placeholder="Password"
              className="  form-control custom-input"
            />
          </div>

        <Link to="/profile"> <motion.button
            type="submit"
            className="btn btn-login w-100 mb-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button></Link> 

          <div className="text-center">
            <a href="#" className="forgot-link">Forgot Password?</a>
            <div className="mt-2">
              <span>Don’t have an account? </span>
              <Link to="/register" className="register-link">Sign Up</Link>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
