import React from 'react'
import { ToastContainer ,toast } from 'react-toastify';
const Upload = () => {

    
    const handleSubmit=(event)=>{

        event.preventDefault();
        
        const form=event.target;
        const name=form.Name.value;
        const img=form.img.value;
        const price=form.price.value;
        const quantity=1;

        if(name==="" || img==="" || price==="")
        {
            toast.warn('kindly fill all fields ');
        }else{
            const data={name,img,price,quantity};
            // console.log(foods,"foods in object ");
            
            fetch('http://localhost:7000/upload',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(data),
            })
            .then((data)=>{
                toast.success('added successfully');
                form.reset();
                window.location.href="/uget"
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
            <h2>UPLOAD</h2>
            <div class="upload0">
                <label ><b>Name</b></label>
                <input type="text" name="Name" className='ms-3'/>
            </div>
            <div class="upload1">
                <label value="img"><b>IMAGE</b></label>
                <input type='img' name="img" className='ms-3'/>
             </div>
        
             <div class="upload4">
                <label value="price"><b>PRICE</b></label>
                <input type='numbers' name='price' className='ms-3'/>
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


export default Upload