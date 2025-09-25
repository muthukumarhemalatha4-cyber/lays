import React from 'react'
import { ToastContainer ,toast } from 'react-toastify';
const Address = () => {

    
    const handleSubmit=(event)=>{

        event.preventDefault();
        
        const form=event.target;
        const address=form.address.value;
        const landmark=form.landmark.value;
        const city=form.city.value;
        const state=form.state.value;
        const pin=form.pin.value;
        

        if(address==="" ||  landmark==="" || city==="" || state==="" || pin==="")
        {
            toast.warn('kindly fill all fields ');
        }else{
            const data={address,landmark,city,state,pin};
            // console.log(foods,"foods in object ");
            
            fetch('http://localhost:7000/uploadaddress',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(data),
            })
            .then((data)=>{
                toast.success('added successfully');
                form.reset();
                window.location.href="/addressget"
            }
            )

        }

        }

        return (
            <div>
                <ToastContainer/>
              <div class="card upload6">
         <div class="card-body upload5">
        <form onSubmit={handleSubmit} >
            <h2>UPLOAD Address</h2>
            <div class="upload0">
                <label ><b>address</b></label>
                <input type="text" name="address" className='ms-3'/>
            </div>
            <div class="upload1">
                <label><b>landmark</b></label>
                <input type='text' name="landmark" className='ms-3'/>
             </div>
        
             <div class="upload4">
                <label><b>city</b></label>
                <input type='text' name='city' className='ms-3'/>
            </div>
             <div class="upload4">
                <label><b>state</b></label>
                <input type='text' name='state' className='ms-3'/>
            </div>
             <div class="upload4">
                <label><b>pin</b></label>
                <input type='number' name='pin' className='ms-3'/>
            </div>

            <div class="upload7">
                <button type="submit" class="btn btn-primary">upload</button>
                
            </div>
        </form>
        </div>
        </div>
    </div>
    
       )

}


export default Address