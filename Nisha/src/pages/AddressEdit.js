import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { toast,ToastContainer } from 'react-toastify';


const AddressEdit = () => {
  
    const{id}=useParams();

    const [productsItems,setproductsItems]=useState ({

    })

    useEffect(()=>{
     fetch(`http://localhost:7000/getaddressone/${id}`)
       .then((res)=>res.json())
       .then((data)=>setproductsItems(data))
      },[])

    const handleUpdate=(event)=>{
    event.preventDefault();
        const form=event.target;
        const address=form.address.value;
        const landmark=form.landmark.value;
        const city=form.city.value;
        const state=form.state.value;
        const pin=form.pin.value;
            const data={address,landmark,city,state,pin};

    fetch(`http://localhost:7000/editaddress/${id}`,{
        method:"PATCH",
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(data),
        })
        .then((res)=>res.json())
        .then((data)=>{
        toast.warn("successfully updated");
        window.location.href="/addressget";
        })
    } 
 
 return (
    <div>
      <ToastContainer />
    <div class="card update6">
    <div class="card-body update5">

     <form onSubmit={handleUpdate} >
            <h2>update Address</h2>
            <div class="upload0">
                <label ><b>address</b></label>
                <input type="text" name="address" className='ms-3' defaultValue={productsItems.address}/>
            </div>
            <div class="upload1">
                <label><b>landmark</b></label>
                <input type='text' name="landmark" className='ms-3' defaultValue={productsItems.landmark}/>
             </div>
        
             <div class="upload4">
                <label><b>city</b></label>
                <input type='text' name='city' className='ms-3' defaultValue={productsItems.city}/>
            </div>
             <div class="upload4">
                <label><b>state</b></label>
                <input type='text' defaultValue={productsItems.state} name='state' className='ms-3'/>
            </div>
             <div class="upload4">
                <label><b>pin</b></label>
                <input type='number' name='pin' defaultValue={productsItems.pin} className='ms-3'/>
            </div>

            <div class="upload7">
                <button type="submit" class="btn btn-primary">Update</button>
                
            </div>
        </form>
   </div>
   </div>
   </div>
  )
}


export default AddressEdit