import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { toast,ToastContainer } from 'react-toastify';


const Fbedit = () => {
  
    const{id}=useParams();

    const [productsItems,setproductsItems]=useState ({
    })

    useEffect(()=>{
     fetch(`http://localhost:7000/getallFeed/${id}`)
       .then((res)=>res.json())
       .then((data)=>setproductsItems(data))
      },[])

    const handleUpdata=(event)=>{
    event.preventDefault();
    const form=event.target;
    const productName= form.productName.value;
    const gudComment=form.gudComment.value;
    const badcomment=form.badcomment.value;
   
    const update={productName,gudComment,badcomment};
    console.log(update);

    fetch(`http://localhost:7000/editFeedback/${id}`,{
        method:"PATCH",
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(update),
        })
        .then((res)=>res.json())
        .then((data)=>{
        toast.warn("successfully updated");
        window.location.href="/feedbackget";
        })
    } 
 
 return (
    <div>
      <ToastContainer />
    <div class="card update6">
    <div class="card-body update5">
<form onSubmit={handleUpdata}>
       <h2> EDIT FEEDBACK COMMENT</h2>
       <div class="update0">
           <label><b>ProductName</b></label>
           <input type="text" name="ProductName" defaultValue= {productsItems.productName} className='ms-3'/>
       </div>
       <div class="update1">
           <label><b>gudComment</b></label>
           <input type='text' name="gudcomment" defaultValue={productsItems.gudComment} className='ms-3'/>
           </div>
           <div class="update2">
           <label><b>badcomment</b></label>
           <input type='text'name="bad comment" defaultValue={productsItems.badcomment}className='ms-3'/>
           </div>
       <div class="update7 ms-3">
           <button type="submit" class="btn btn-primary">UPDATE</button>
           
       </div>
   </form>
   </div>
   </div>
   </div>
  )
}


export default Fbedit