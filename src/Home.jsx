import React from "react";
import'./Home.css';

const Home=({profile})=>{
    const{src,alt}=profile
    return(
     <container id="Home" className="Home"> 
        <section className="Home-card fade-in">
            <div className="Home-text">
                <h1>Mani Manohar Kola</h1>
                <h2>Frontend Developer</h2>
                <p>Frontend Developer specializing in React and modern UI development.<br /> Passionate about writing clean code and delivering smooth user experiences.</p>
                <div className="hero-buttons">
                <a href="/Mani manohar Resume.pdf" download className="btn">
                Download Resume
                </a>
            </div>
            </div>
            <div className="Home-image">
                <img src={src} alt={alt} />
            </div>
        </section>   
        <footer className="footer">
            <p>© 2026 Mani Manohar Kola. All rights reserved.</p>
        </footer>
     </container>      
    )
};

export default Home;