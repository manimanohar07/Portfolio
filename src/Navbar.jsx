import React, { useState } from "react";
import './Navbar.css';
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar=()=>{
    const [open, setOpen]=useState(false);
    return(
        <nav className="Navbar">
            <div className="menu-icon" onClick={()=>setOpen(!open)}>{open?<FaTimes/>:<FaBars/>}</div>
            <ul className={`nav-links ${open?"active":""}`}>
                <div className="logo"></div>
                <li><a href="#Home" onClick={()=>setOpen(false)}>Home</a></li>
                <li><a href="#About" onClick={()=>setOpen(false)}>About</a></li>
                <li><a href="#Skills" onClick={()=>setOpen(false)}>Skills</a></li>
                <li><a href="#Project" onClick={()=>setOpen(false)}>Project</a></li>
                <li><a href="#Contact" onClick={()=>setOpen(false)}>Contact</a></li>
                <></>
            </ul>
        </nav>
    )
};
export default Navbar;