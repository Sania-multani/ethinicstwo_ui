import React from "react";
import { motion } from "framer-motion";
import { FaUserAlt, FaLock, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="ethnic-bg d-flex align-items-center justify-content-center vh-100">
      <motion.div
        className="register-card p-4 p-md-5 shadow-lg"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="text-center mb-4">
          <h1 className="brand-name">EthnicAura</h1>
          <p className="tagline">Join the world of elegance ✨</p>
        </div>

        <form>
          {/* Full Name */}
          <div className="form-group position-relative mb-3">
            {/* <FaUserAlt className="input-icon" /> */}
            <input
              type="text"
              placeholder="Full Name"
              className="form-control custom-input"
            />
          </div>

          {/* Email */}
          <div className="form-group position-relative mb-3">
            {/* <FaEnvelope className="input-icon" /> */}
            <input
              type="email"
              placeholder="Email Address"
              className="form-control custom-input"
            />
          </div>

          {/* Password */}
          <div className="form-group position-relative mb-3">
            {/* <FaLock className="input-icon" /> */}
            <input
              type="password"
              placeholder="Password"
              className="form-control custom-input"
            />
          </div>

          {/* Confirm Password */}
          <div className="form-group position-relative mb-4">
            {/* <FaLock className="input-icon" /> */}
            <input
              type="password"
              placeholder="Confirm Password"
              className="form-control custom-input"
            />
          </div>

          <motion.button
            type="submit"
            className="btn btn-register w-100 mb-3"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register
          </motion.button>

          <div className="text-center">
            <span>Already have an account? </span>
            <Link to="/login" className="login-link">Login</Link>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;
