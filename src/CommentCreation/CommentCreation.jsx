import React, { useState } from "react";
import {Input} from "@heroui/react";
import { IoSend } from "react-icons/io5";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export default function CommentCreation({id,queryKey}) {
    const [commentValue,setCommentValue]=useState("")
    const commentObj = {
        content: commentValue 
    }

    
    function handleAddComment(){

        return axios.post(`https://route-posts.routemisr.com/posts/${id}/comments`,commentObj,
            {
                headers: {
                  Authorization: `Bearer ${localStorage.getItem("tkn")}` 
                  }
            }
        )
    }

    
    const queryClient = useQueryClient(); 

    const {data,isError, isSuccess,mutate:createCommentMutation} = useMutation(
        {
            mutationFn:handleAddComment,

            onSuccess: ()=>{
                queryClient.invalidateQueries({queryKey:queryKey})
                setCommentValue("")
            },
            onError: ()=>{},
            onSettled: ()=>{}
        },

    )

  return (
    <Input
      className="w-full p-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
      endContent={
        <button
          aria-label="Comment"
          className="inline-flex items-center justify-center cursor-pointer"
          type="button"
            
        >
          <IoSend onClick={createCommentMutation} size={20} color="cyan"/>

        </button>
      }
      placeholder="Enter your Comment"
      type="text"
      variant="faded"
      value={commentValue}
    onChange={(e)=>setCommentValue(e.target.value)}
    
    />
  );
}
