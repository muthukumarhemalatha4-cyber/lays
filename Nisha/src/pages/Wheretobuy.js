import React from 'react'
import img1 from "../image/LAYS Ultimate Grilled Cheese-104-1x1.jpg";
import img2 from "../image/Lays Mochi Brownies-024-1200x1200 (1).png";
import img3 from "../image/LAYS Potato Soup-053-1x1.jpg";
import Seconddata from '../Mapping/Seconddata'
import { useSelector,useDispatch } from 'react-redux';
import { addTocart,deleteFromCart } from '../Redux/Cartslice';

import "./Wheretobuy.css";

const Wheretobuy = () => {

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
     <div className='container'>
<div className='row'>
{
  Seconddata.map((b)=>
    <div className='col-3' key={b.id} >
      <div class="card">
  <img src={b.img} class="card-img-top" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">{b.name}</h5>
    <p class="card-text">{b.price}</p>
 {
        cartitems.find(b=>b.id===b.id)?(
        <button class="btn btn-danger cartbutton" onClick={()=>deleteCart(b)} > Remove From Cart </button>)
            :
       (<button class="btn btn-danger cartbutton"  onClick={()=>addCart(b)} > Add To Cart </button>)
    }


  </div>
</div>
    </div>
  )
}
</div>
</div>

{/* 
  <div class="card">
    <img src={img2} class="boo" alt="..."/>
    <div class="card-body">
      <h5 class="moo">LAY'S® Mochi Brownies</h5>
    </div>
    <div class="card-footer">
      <small class="text-body-secondary"></small>
    </div>
  </div>
  <div class="card">
    <img src={img3} class="boo" alt="..."/>
    <div class="card-body">
      <h5 class="yoo">LAY'S® Wavy Easy Buffalo Chicken Dip</h5>
    </div>
    <div class="card-footer">
      <small class="text-body-secondary"></small>
    </div>
   </div>  */}
</div>
  )
}

export default Wheretobuy
