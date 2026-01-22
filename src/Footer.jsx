import React from "react";
import'./Footer.css';
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";


const Footer=()=>{
    return(
         <footer className="Footer">
      <p className="footer-text">
        © {new Date().getFullYear()} Manohar. All rights reserved.
      </p>

      <div className="footer-icons">
        <a href="https://github.com/yourusername" target="_blank">
          <FaGithub />
        </a>
        <a href="https://linkedin.com/in/yourusername" target="_blank">
          <FaLinkedin />
        </a>
        <a href="mailto:manimanoharkola07@gmail.com">
          <FaEnvelope />
        </a>
      </div>
    </footer>
    )
};

export default Footer;