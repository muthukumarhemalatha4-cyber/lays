import React from 'react'
import img2 from "../image/128-Lay's-Poppables-Website-Banners_SS_V2.png"
import img3 from "../image/Lightly Salted Classic.png"
import img4 from "../image/Wavy Original_0.png"
import img5 from "../image/Stax SCO.png"

import FirstData from '../Mapping/FirstData'
import { useSelector,useDispatch } from 'react-redux';
import { addTocart,deleteFromCart } from '../Redux/Cartslice';

import "./Products.css"


const Products = () => {
  const cartitems=useSelector((state)=>state.cart.cartitems);
 
  const dispatch=useDispatch();


  const addCart=(item)=>{
    dispatch(addTocart(item))
  }
 
  const deleteCart=(item)=>{
    dispatch(deleteFromCart(item))
}

  return (
    <div className='hemala'>
      <div class="card-group row">
        {
          FirstData.map(
            (item)=>
              <div className='col-3' key={item.id}>
                <div className="card">
                  <img src={item.img}/>
                  <div class="card-body">
                    <h5 class="card-tittle">{item.Name}</h5>
                    <p class="card-text">{item.price}</p>
    {
        cartitems.find(Items=>Items.id===item.id)?(
        <button class="btn btn-danger cartbutton" onClick={()=>deleteCart(item)} > Remove From Cart </button>)
            :
       (<button class="btn btn-danger cartbutton"  onClick={()=>addCart(item)} > Add To Cart </button>)
    }

                  </div>
                  
</div>
</div>
          )      

          
        }

{/*       
   <div class="card">
    <img src={img2} class="card-img-top" alt="..."/>
    <h1>blue lays</h1>
    <h2>Rs.10</h2> 
  </div> */}
  {/* <div class="card">
    <img src={img3} class="card-img-top" alt="..."/>
    <h2>green lays</h2>
     <h2>Rs.10</h2>
   </div>  
  <div class="card">
    <img src={img4} class="card-img-top" alt="..."/>
    <h3>red lays</h3>
     <h2>Rs.10</h2>
  </div>
  <div class="card">
    <img src={img5} class="card-img-top" alt="..."/>
 <h3>green lays</h3>
     <h2>Rs.10</h2>
  </div>  */}
</div>
   
<div class="hee">
<div class="hee1">
<video controls autoplay muted src='https://curator-assets.b-cdn.net/881ce565-8dc7-42dc-9215-60c2b8b0f511/370189380.mp4'/>  
<video controls autoplay muted src='https://curator-assets.b-cdn.net/881ce565-8dc7-42dc-9215-60c2b8b0f511/370239599.mp4'/>
<video controls autoPlay muted src='https://curator-assets.b-cdn.net/881ce565-8dc7-42dc-9215-60c2b8b0f511/370098710.mp4'/>
</div>
<div class="hee2">
<video controls autoplay muted src='https://curator-assets.b-cdn.net/881ce565-8dc7-42dc-9215-60c2b8b0f511/370148158.mp4'/>
<video controls autoplay muted src='https://curator-assets.b-cdn.net/881ce565-8dc7-42dc-9215-60c2b8b0f511/369855107.mp4'/> 
</div>
</div>



    </div>
  )
}

export default Products
