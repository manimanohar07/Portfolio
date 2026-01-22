import React, { useState } from "react";
import './Project.css';

const Projects=({projects})=>{
    const [visibleCount,setVisibleCount]=useState(3);//initially show 3 projects
    const handleShowMore=()=>{
        setVisibleCount((prev)=>prev+3); //show 3 more each click
    };
    return(
        <section id="Project" className="Project">
            <h2>Projects</h2>
            <div className="Project-grid">
                {projects.slice(0, visibleCount).map((project,index)=>{
                    return(
                        <div key={index} className="Project-card">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>

                            <div className="tech">
                                {project.tech.map((item,i)=>{
                                    return(
                                        <span key={i}>{item}</span>
                                    )
                                })}
                            </div>

                            <div className="links">
                                <a href={project.github} target="_blank">GitHub</a>
                                {project.live && (
                                    <a href={project.live} target="_blank">Live</a>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
            {visibleCount < projects.length && (
              <div className="more-button">
              <button onClick={handleShowMore}>More Projects</button>
              </div>)}
        </section>
    )
};
export default Projects;