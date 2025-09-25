import React from 'react'
import img from "../image/Lays-Logo.png";
import {Link} from 'react-router-dom'

const Header = () => {
  return (
    <div>
    
<nav class="navbar bg-body-tertiary">
  <div class="container">
    <a class="navbar-brand" href="#">
       
      <Link to="/">
            <img src={img} alt="" width="100" height="80"/>
      </Link>
    </a>

 <ul class="nav justify-content-end">
   <li class="nav-item">
    <Link class="nav-link" to="/Cartpages"><li>Cartpages</li></Link>
  </li>
  <li class="nav-item">
    <Link to ="/products" class="nav-link"><li>Products</li></Link>
  </li>

  <li class="nav-item">
    <Link class="nav-link" to="/Abt">About us</Link>
  </li>
  <li class="nav-item">
    <Link class="nav-link" to="/Fifaworldcup">Fifaworldcup</Link>
  </li>
  <li class="nav-item">
    <Link class="nav-link" to="/wheretoBuy"><li>WheretoBuy</li></Link>
  </li> 
   {/* <li class="nav-item">
    <Link class="nav-link" to="/upload"><li>Upload</li></Link>
  </li>      
   <li class="nav-item">
    <Link class="nav-link" to="/feedback"><li>Feedback</li></Link>
  </li>      
   <li class="nav-item">
    <Link class="nav-link" to="/address"><li>Address</li></Link>
  </li> 
   <li class="nav-item">
    <Link class="nav-link" to="/regsitor"><li>Register</li></Link>
  </li>  */}
       
       
</ul>
  </div> 
</nav>


</div>
    

  )
}

export default Header

































































































