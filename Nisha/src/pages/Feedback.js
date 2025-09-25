import React from 'react'
import { ToastContainer ,toast } from 'react-toastify';
const Feedback= () => {

    
    const handleSubmit=(event)=>{

        event.preventDefault();
        
        const form=event.target;
        const productname=form.productName.value;
        const gudComment=form.gudcomment.value;
        const badcomment=form.badcomment.value;
       
        if(productname ==="" || gudComment ==="" || badcomment ==="")
        {
            toast.warn('kindly fill all fields ');
        }else{
            const data={productname,gudComment,badcomment};
            // console.log(foods,"foods in object ");
            
            fetch('http://localhost:7000/uploadfeedback',{
                method:"POST",
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(data),
                
            })
            .then((data)=>{
                            toast.success('added successfully');
                            form.reset();
                            window.location.href="/feedbackget"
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
            <h2> FEEDBACK COMMENT</h2>
            <div class="upload0">
                <label ><b>ProductName</b></label>
                <input type="text" name="productName" className='ms-3'/>
            </div>
            <div class="upload1">
                <label><b>GudComment</b></label>
                <input type='text' name="gudcomment" className='ms-3'/>
             </div>
        
             <div class="upload4">
                <label><b>Badcomment</b></label>
                <input type='text' name='badcomment' className='ms-3'/>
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


export default Feedback