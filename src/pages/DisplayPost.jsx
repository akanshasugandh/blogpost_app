import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Controller } from 'react-hook-form';
import { Link } from 'react-router-dom';

function DisplayPost() {

        const [posts, setPosts]= useState([]);

    const getAllPosts=()=>{
        axios.get("http://localhost:5000/posts")
        .then(response=>{
            if(response.status===200)
            {
                setPosts(response.data)
            
            }
        }
        )
        .catch(error=>alert("Something went wrong, try again later!"))
       
    }

    useEffect(getAllPosts, []);

    function deletePost(id)
    {
        axios.delete(`http://localhost:5000/posts/${id}`)
        .then(response=>
        {
            if(response.status===200)
            {
                alert("Post deleted successfully!")
                getAllPosts();
            }
        }
        )
        .catch(error=>alert("Unable to delete post!"))
    }

  return (
    <div className='card'>
        <h2 className='text-center fst-italic text-info'>Check all blog posts here!</h2>
        <table className='table table-striped'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Title</th>
                    <th>Body</th>
                    <th>Author</th>
                    <th>Comments</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    posts.map((post, index)=>
                        <tr key={index}>
                            <td>{post.id}</td>
                            <td>{post.title}</td>
                            <td>{post.body}</td>
                            <td>{post.author}</td>
                            <td>
                                <input type='checkbox' checked={post.commentsOn}/>
                            </td>
                            <td>
                                <div className='d-flex'>
                                <Link className='me-2' to={`/edit/${post.id}`}><i className='bi bi-pen-fill'></i></Link>
                                <button className='btn btn-danger' onClick={()=>deletePost(post.id)}><i className='bi bi-trash'></i></button>
                            </div>
                            </td>

                        </tr>

                    )
                }
            </tbody>

        </table>
    </div>
  )
}

export default DisplayPost