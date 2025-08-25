import React from 'react'
import './Hero.css'
// import profile_img from '../../assets/profile_img.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import anup1_logo from '../../assets/anup1_logo.png'


const Hero = () => {
  return (
    <div className='hero' id="hero">
      <img src={anup1_logo} alt="" />
      <h1><span>I'am Anup kumar singh,</span>frontend developer based in India</h1>
      <p>I am a frontend developer from Punjab,India.</p>
      <div className="hero-action">
        <div className="hero-connect"> <AnchorLink className='anchor-link' offset={50} href='#contact'><p onClick={()=>setMenu("Contact")}></p>Connect With Me</AnchorLink></div>
        <div className="hero-resume">My resume</div>
      </div>
      
    </div>
  )
}

export default Hero
