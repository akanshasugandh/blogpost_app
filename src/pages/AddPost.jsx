import axios from 'axios';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom';

function AddPost() {

    const {register, handleSubmit, reset, setValue, formState:{error}}=useForm();
    const navigate=useNavigate();
    const {id}=useParams();
    const savePost=(post)=>{
        if(id===undefined)
        {
            axios.post("http://localhost:5000/posts", post)
            .then(response=>
                {
                if(response.status===201)
                {
                    alert("Blog saved successfully");
                    navigate('/display')
                }
                }
            )
            .catch(error=>alert("Unable to save data in post!"))
        }
       
        }


    return (
  
        <div className='card'>
            <h3 className='text-center fst-italic text-info'>Begin with your blog journey!</h3>
            <h5 className='text-center fst-italic text-info'>Add your post here...</h5>
            <div className='form-container'>
            <form onSubmit={handleSubmit(savePost)}>
            
                <div className='form-group d-flex mb-2'>
                <label className='form-label'>Enter Post Title</label>
                <input type='text' className='form-control' {...register("title")}/>
                </div>

                <div className='form-group d-flex mb-2'>
                <label className='form-label'>Enter Post Description</label>
                <input type='text' className='form-control' {...register("body")}/>
                </div>

                <div className='form-group d-flex mb-2'>
                <label className='form-label'>Enter Author's name</label>
                <input type='text' className='form-control' {...register("author")}/>
                </div>

                <div className="form-group d-flex mb-2">
                <label className='form-check-label'>Comments enabled?</label> 
                <input type='checkbox' className='form-check-input text-center' {...register("commentsOn")}/>
                </div>
                
                <div className='text-center'>
                    <button className='btn btn-info'>Submit</button>
                </div>

            </form>

           </div> 
        </div>
    
  )
}

export default AddPost