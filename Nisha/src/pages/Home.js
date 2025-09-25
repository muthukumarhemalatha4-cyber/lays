import React from 'react'
import img1 from "../image/adv1.jpg";
import img2 from "../image/advt2.jpg";
import img3 from "../image/advt3.jpg";
import img4 from "../image/dii1.jpg";
import img5 from "../image/dii2.jpg";
import img6 from "../image/dii3.jpg";
import img7 from "../image/LAYS Potato Soup-053-1x1.jpg";
import "./Home.css"
import Thirddata from '../Mapping/Three';
import { useSelector,useDispatch } from 'react-redux';
import { addTocart,deleteFromCart } from '../Redux/Cartslice';

const Home = () => {

    const cartitems=useSelector((state)=>state.cart.cartitems);
   
    const dispatch=useDispatch();
  
  
    const addCart=(item)=>{
      dispatch(addTocart(item))
    }
   
    const deleteCart=(item)=>{
      dispatch(deleteFromCart(item))
  }
  return (
    <div>
      <div id="carouselExample" class="carousel slide">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={img1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={img2} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={img3} class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

<div>
  <div class="mom">
  <div class="col hema" >
  <h1 class="pt-4">LAY'S® Ultimate Grilled Cheese</h1>
  <p>Share this recipe<box-icon name='x'></box-icon>
            <box-icon type='logo' name='linkedin'></box-icon>
            <box-icon type='logo' name='instagram'></box-icon>
            <box-icon type='logo' name='facebook'></box-icon></p>
<h2>Serve this crispy-on-the-outside,<br/>
   ooey-gooey-on-the-inside grilled cheese.</h2>
</div>
<div class="col hema2">
  <img src={img7} alt=""width="700" height="500"/>
</div>
</div>
</div>

<div className='container'>
<div className='row'>
{
  Thirddata.map((a)=>
    <div className='col-3' key={a.id} >
      <div class="card">
  <img src={a.img} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{a.name}</h5>
    <p class="card-text">{a.price}</p>
     {
        cartitems.find(a=>a.id===a.id)?(
        <button class="btn btn-danger cartbutton" onClick={()=>deleteCart(a)} > Remove From Cart </button>)
            :
       (<button class="btn btn-danger cartbutton"  onClick={()=>addCart(a)} > Add To Cart </button>)
    }
  </div>
</div>
    </div>
  )
}
</div>
</div> 
{/* 
   <div class="card-group">
  <div class="card"width ="70%">
    <img src={img4}class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="card-title">lays crispy</h5>
     
      <p class="card-text"><small class="text-body-secondary">Rs10</small></p>
    </div>
  </div>
  <div class="card"width ="70%">
    <img src={img5} class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="Ultimate Grilled Cheesec">Ultimate Grilled Cheese</h5>
       <p class="card-text"><small class="text-body-secondary">Rs10</small></p>
     
    </div>
  </div>
  <div class="card" width="70% ">
    <img src={img6}class="card-img-top" alt="..."/>
    <div class="card-body">
      <h5 class="card-title">Lays cheese</h5>
     
      <p class="card-text"><small class="text-body-secondary">Rs 40</small></p>
    </div>
  </div>
</div> */}
  </div>
  )
}

export default Home
