import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
// import profile_img from '../../assets/profile_img.svg'
import anup1_logo from '../../assets/anup1_logo.png'

const About = () => {
  return (
    <div id="about" className='about'>
      <div className="about-title">
        <h1>About me</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="about-sections">
        <div className="about-left">
          <img src={anup1_logo} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>Hi, I’m Anup Singh! I’m a Frontend Developer who loves turning ideas into interactive and responsive websites. I’ve built my own portfolio and a few projects using HTML, CSS, JavaScript, and React. Always excited to learn, grow, and create cool web experiences!.</p>
            <p>My passion for frontend development is reflected in the projects I have built during my learning journey, along with the dedication and curiosity I bring to every new challenge.</p>
          </div>
          <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"50%"}}/></div>
            <div className="about-skill"><p>React JS</p><hr style={{width:"70%"}}/></div>
            <div className="about-skill"><p>JavaScript</p><hr style={{width:"60%"}}/></div>
            <div className="about-skill"><p>MYSQL</p><hr style={{width:"50%"}}/></div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>10+</h1>
          <p>PERSONAL & PRACTICE PROJECTS</p>
        </div>
       <hr />
       <div className="about-achievement">
          <h1>5+</h1>
          <p>FRONTEND TECHNOLOGIES LEARNED</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>150+</h1>
          <p>CODING CHALLENGES SOLVE</p>
        </div>
      </div>
      
    </div>
  )
}

export default About
