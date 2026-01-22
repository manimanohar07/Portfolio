import React from "react";
import './About.css'

const About=()=>{
    return(
        <section id="About" className="About">
            <div className="About-photo">
                <img src="images/2.png" alt="Mani-manohar" />
            </div>
            <div className="About-text">
                <h1>Introduction</h1>
                <span className="underline"></span>
                <h2>About me</h2>
                <p>I am a 2022 graduate with a strong interest in front-end development. Over the past few years, I have focused on building a solid foundation in HTML, CSS, JavaScript, and React by creating practical projects and continuously improving my problem-solving skills.</p>
                <p>I enjoy turning ideas into clean, user-friendly interfaces and writing readable, maintainable code. I am comfortable working with React concepts such as components, props, state, and hooks, and I regularly use Git and GitHub to manage my projects.</p>
                <p>I am now looking for an opportunity where I can contribute as a front-end developer, learn from experienced team members, and grow professionally while delivering quality work.</p>

            </div>

        </section>
    )
};

export default About;