import React,{useEffect, useRef} from "react";
import './Skills.css';

const Skills=({skills})=>{
    const skillRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target.querySelector(".fill");
            if (fill) {
              fill.style.width = fill.dataset.level; // set width dynamically
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    skillRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      skillRefs.current.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

    return(
        <section id="Skills" className="Skills">
            <h2>Skills</h2>
            <small className="note">*Comfort level based on hands-on project experience</small>
            <div className="skill-grid">
                {skills.map((skill,index)=>{
                    return(
                    <div key={index} className="skill-card" ref={(el) => (skillRefs.current[index] = el)}>
                        <spam>{skill.name}</spam>
                        <div className="bar">
                            <div className="fill" data-level= {`${skill.level}%`} style={{ width:"0"}}></div>
                        </div>
                        <small>{skill.level}%</small>
                    </div>
                    );
                })}
            </div>
        </section>
    )
};
export default Skills;