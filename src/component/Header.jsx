import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <div className='text-bg-info p-3 d-flex justify-content-between p-4'>
        <h1 className='fst-italic text-light'>Blog Platform</h1>

        <div className>
            <Link className='btn btn-outline-light me-2' to="/add">Add Post</Link>
            <Link className='btn btn-outline-light ms-2' to="/display">Display Post</Link>
        </div>
    </div>
  )
}

export default Header