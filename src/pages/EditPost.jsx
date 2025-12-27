import axios from 'axios';
import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom'

function EditPost() {

    const {id} = useParams();
   const navigate = useNavigate();
   const {register, handleSubmit, setValue, reset, formState:{errors}} = useForm();

   const getBlogToEdit = ()=>{
                axios.get(`http://localhost:5000/posts/${id}`)
            .then(response=>
            {
                for(let prop in response.data)
                {
                    setValue(prop, response.data[prop])
                }
            }
            )
            .catch(error=>alert("Unable to update post!"))
   }

   useEffect(getBlogToEdit, []);

   function updatePostData(post)
   {
            axios.put(`http://localhost:5000/posts/${id}`, post)
            .then(response=>{
                if(response.status===200)
                {
                    alert("Blog post updated successfully...!")
                    navigate('/display')
                }
            })
            .catch(error=>alert("Unable to update blog post!"))
   }

  return (
            <div className='card'>
            <h5 className='text-center fst-italic text-info'>Update your post here...</h5>
            <div className='form-container'>
            <form onSubmit={handleSubmit(updatePostData)}>

                <div className='form-group d-flex mb-2'>
                <label className='form-label'>Enter Id</label>
                <input type='text' className='form-control' {...register("id")} disabled={true} />
                </div>

            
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
                <label className='form-check-label'>Comments</label> 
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

export default EditPost