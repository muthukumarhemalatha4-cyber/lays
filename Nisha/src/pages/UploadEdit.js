import { useEffect,useState } from "react";
import {useParams}from 'react-router-dom';
import{toast,ToastContainer}from 'react-toastify';
const UploadEdit=()=>{
    const{id}=useParams();
    const[productsItems,setproductsItems]=useState({
    }) 
useEffect=(()=>{
    fetch('http:loacalhost:7000/getall/${id}')
    .then((res)=>res.json())
    .then((data)=>setproductsItems(data))
},[])
const handleUpdata=(event)=>{
   event. preventdefault();
   const form=event.target;
   const name=form.name.value;
   const img=form.img.value;
   const price=form.price.value;
   const data={name,img,price};
   fetch('http:localhost:7000/editupload/${id}'),{
          Method:"PATCH"}
          headers:{
            'content-type'; 'application/json'
          }
          body;json.stringify(data)
        }
        then((res)=>res.json())
        .then((data)=>{
            toast.warn("successfully the page");
            window.location.href='/uget';
      })
      return(
        <div>
            <ToastContainer/>
        <div class= 'card upload 6'>
             <div class= ' card-body-upload 5'>
            <form onsubmit = {handleUpdata}>
               <h2>EDIT UPLOAD PAGE</h2>
               <div class='upload0'>
                <label><b>name</b></label>
                <input type='text' name="name" className="ms-3" defaultValue={productsItems.name}/>
                </div>
                <div class= 'upload1'>
                    <label><b>image</b></label>
                    <input type='img' name="img" className="ms-3" defaultValue={productsItems.img}/>
                </div>
                 <div class= 'upload2'>
                    <label><b>price</b></label>
                    <input type='img' name="img" className="ms-3" defaultValue={productsItems.img}/>
                </div>
                <div class='upload3'>
                    <button type='submit'class='btn-btn-primary'>upload</button>
                 </div>  
            </form>
             </div>
        </div>
        </div>
        
      )
    }
export default UploadEdit
      

