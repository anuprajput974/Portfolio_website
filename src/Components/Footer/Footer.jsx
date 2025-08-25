import React from 'react'
import './Footer.css'
import anup_logo from '../../assets/anup_logo.svg'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer' id="footer">
      <div className="footer-top">
        <div className="footer-top-left">
          <img src={anup_logo} alt="" />
          <p>Hi, I’m Anup Singh! I’m a Frontend Developer who loves turning ideas into interactive and responsive websites.</p>
        </div>
        <div className="footer-top-right">
          <div className="footer-email-input">
            <img src={user_icon} alt="" />
            <input type="email" placeholder='Enter your email' />
          </div>
          <div className="footer-subscribe">
            Subscribe
          </div>
        </div>
      </div>
      <hr />
      <div className="footer-bottom">
        <p className="footer_bottom-left">@ 2025 Anup kumar singh. All rights reserved</p>
        <div className="footer-bottom-right">
          <p>Terms of Services</p>
          <p>Privacy Policy</p>
          <p>Connect with me</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
