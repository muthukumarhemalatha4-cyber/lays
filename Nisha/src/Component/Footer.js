import React from 'react'
import img from "../image/Lays-Logo.png";
import img1 from "../image/Capture.JPG";
import "./Footer.css"

const Footer = () => {
  return (
    <div>
      <div class="test">
        <img src={img1} alt="" width="" height=""/> 
      </div>
    
    
 <div class="gee">
  <div class="gee1">
  <p class="ps-4">Contact Us</p>

  <p>FAQ</p>
  
  <p>Terms & Conditions</p>
 
  <p>Privacy Policy</p>
 
  <p>Accessibility Statement</p>
 
  <p>Cookie Preferences</p>
 </div>
 <div class="gee2">
   <img src={img} alt="" width="100" height="80"/> 
 </div>
 <div class="gee3">
 <p>All snack brands are registered trademarks of Frito-Lay North America, Inc. ©2025.</p>
 </div>
</div>
 









    </div>
  )
}

export default Footer
