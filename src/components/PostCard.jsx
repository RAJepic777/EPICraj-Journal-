import React from 'react'
import appwriteService from "../appwrite/config"
import {Link} from 'react-router-dom'

function PostCard({$id, title, featuredImage}) {
    
  return (
    <Link className='post-card-link' to={`/post/${$id}`}>
        <div className='post-card w-full bg-gray-100 rounded-xl p-4'>
            <div className='w-full justify-center mb-4'>
                <img
                    src={appwriteService.getFileUrl(featuredImage)}
                    alt={title}
                    className='post-card-image rounded-xl'
                />

            </div>
            <h2
            className='post-card-title text-xl font-bold'
            >{title}</h2>
        </div>
    </Link>
  )
}


export default PostCard