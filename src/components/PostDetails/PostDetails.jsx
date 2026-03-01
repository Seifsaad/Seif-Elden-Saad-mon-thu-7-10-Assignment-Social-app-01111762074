import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useParams } from 'react-router-dom'
import LoaderPage from '../../Loader Page/LoaderPage'
import PostCard from '../../PostCard/PostCard'

export default function PostDetails() {
    const {id}=useParams()
    function getPostDetails(){
        return axios.get(`https://route-posts.routemisr.com/posts/${id}`,
        {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("tkn")}` 
              }
        })
    }
    const {data,isLoading,isError,error}=useQuery(
        {
            queryKey:["getPostDetails",id],
            queryFn:getPostDetails
        }
    )
    console.log(data);
    console.log(id);
    
    function getPostComments(){
        return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments`,
        {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("tkn")}` 
              }
        })
    }
    const {data:commentsData,isLoading:isCommentsLoading,isError:isCommentsError,error:CommentsError}=useQuery(
        {
            queryKey:["getPostComments",id],
            queryFn:getPostComments
        }
    )
    console.log(commentsData);
    console.log(CommentsError);
    
    const postDetailsObj=data?.data.data.post;
    const postCommentsObj=commentsData?.data.data.comments;
    console.log(postCommentsObj);
    
    
    if(isLoading) return <h1>
        <LoaderPage/>
    </h1>
    if(isError) return <h1>{error.message}</h1>

  return (
    <div className=' w-2/3 mx-auto'>
        <PostCard posts={postDetailsObj} comments={postCommentsObj} isPostDetails queryKey={["getPostComments",id]} />
    </div>
  )
}
