import React, { useContext } from 'react'
import { authContext } from '../context/AuthContext';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import { SyncLoader } from 'react-spinners';
import PostCard from '../PostCard/PostCard';
import { id } from 'zod/v4/locales';

export default function ProfilePosts() {
    const {userId}=useContext(authContext)
  
  function handleMyPosts() {
    return axios.get(`https://route-posts.routemisr.com/users/${userId}/posts`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tkn")}`,
        },
      });
    }
    const { data, isLoading, isError, error} = useQuery({
      queryKey: ["myPosts"],
      queryFn: handleMyPosts,
    
      });
      
      if (isLoading) {
        return <div className='flex justify-center items-center h-screen '><SyncLoader color="rgba(0, 255, 255, 1)" /></div>;
      }
      
      if (isError) {
        return <div>{error.message}</div>;
      }
      const{posts}=data.data.data
      console.log(posts);
      
      
  return (
    <div className='min-h-screen w-1/2 mx-auto p-2 gap-3 flex flex-col'>

        {posts.map(post=><PostCard posts={post} key={post.id} />)}
        
    </div>
  )
}
