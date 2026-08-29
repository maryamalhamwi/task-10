import React from "react";
import { FaPaperPlane } from "react-icons/fa";
import { Styles } from "./styles";

function Footer() {
  return (
    <Styles>

      <div className="footer-container">

        {/* Contact Detail */}

        <div className="footer-column">

          <h3>CONTACT DETAIL</h3>

          <p>123 Business Street, Suite 100,</p>
          <p>New York, NY 10001</p>
          <p>Phone: +1 234 567 890</p>
          <p>Email: info@dkust.com</p>

        </div>


        {/* Quick Links */}

        <div className="footer-column">

          <h3>QUICK LINKS</h3>

          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Portfolio</a>
          <a href="#">Blog</a>
          <a href="#">Contact Us</a>

        </div>


        {/* Our Services */}

        <div className="footer-column">

          <h3>OUR SERVICES</h3>

          <a href="#">Web Development</a>
          <a href="#">Machine Learning</a>
          <a href="#">Robotics</a>
          <a href="#">Industrial Consulting</a>
          <a href="#">Data Analytics</a>

        </div>


        {/* Newsletter */}

        <div className="footer-column newsletter">

          <h3>SUBSCRIBE NEWSLETTER</h3>

          <p>
            Get the latest updates and news.
          </p>

          <div className="subscribe">

            <input
              type="email"
              placeholder="Email Address"
            />

            <button>
              <FaPaperPlane />
            </button>

          </div>

        </div>

      </div>


      {/* Bottom */}

      <div className="footer-bottom">

        <p>
          Copyright © DKUST | All Rights Reserved
        </p>

        <p>
          Created with Figma
        </p>

      </div>

    </Styles>
  );
}

export default Footer;