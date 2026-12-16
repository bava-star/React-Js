
import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

function Footerfile() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4">

          <div className="col-md-4">
            <h5 className="fw-bold mb-4">Resources</h5>
            <p className="footer-link">Refund Policy</p>
            <p className="footer-link">FAQs</p>
            <p className="footer-link">Contact Us</p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold mb-4">THE COMPANY</h5>
            <p className="footer-link">Blog</p>
            <p className="footer-link">Privacy Policy</p>
            <p className="footer-link">Terms of Service</p>
          </div>

          <div className="col-md-4">
            <h5 className="fw-bold mb-4">Connect with us</h5>
            <p className="text-secondary">
              Explore our social media channels to read about our latest insights.
            </p>

            <div className="d-flex gap-3 fs-4 mt-4">
              <FaFacebook className="social-icon" />
              <FaTwitter className="social-icon" />
              <FaInstagram className="social-icon" />
            </div>
          </div>

        </div>

        <hr className="border-secondary my-4" />

        <p className="text-center text-secondary mb-0 small">
          © 2026 The Flower Company. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footerfile;
