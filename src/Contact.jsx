import React from "react";
import{ FaEnvelope, FaGithub, FaLinkedin, FaPhone,FaWhatsapp } from "react-icons/fa";
import './Contact.css'

const Contact=()=>{
    return(
        <section id="Contact" className="Contact">
            <h2>Contact</h2>
            <p className="contact-note">Feel free to reach out for collaboration or opportunities.</p>
            <>
             <div className="contact-item">
                <FaEnvelope />
                <a href="mailto:yourmail@gmail.com">manimanoharkola07@gmail.com</a>
             </div>
             <div className="contact-item">
                <FaPhone />
                <number>+19-7382172353</number>
             </div>
             <div className="contact-item">
                <FaGithub />
                <a href="https://github.com/yourusername" target="_blank">
                github.com/yourusername
                </a>
             </div>
             <div className="contact-item">
                <FaLinkedin />
                <a href="https://linkedin.com/in/yourusername" target="_blank">
                linkedin.com/in/manimanohar
                </a>
             </div>
             <div className="contact-item">
                <FaWhatsapp />
                <a href="tel:+917382172353">+91 7382172353</a>
                <a href="https://wa.me/917382172353">WhatsApp</a>
             </div>
            </>
        </section>
    )
};
export default Contact;