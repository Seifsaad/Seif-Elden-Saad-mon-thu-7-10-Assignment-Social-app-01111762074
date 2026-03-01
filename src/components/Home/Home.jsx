import axios from "axios";
// import React, { useEffect, useState } from "react";
import PostCard from "../../PostCard/PostCard";
import { SyncLoader } from "react-spinners";
import LoaderPage from "../../Loader Page/LoaderPage";
import { useQuery } from "@tanstack/react-query";
import PostCreation from "../../PostCreation/PostCreation";
import { Helmet } from "react-helmet";



export default function Home() {
  // const [allPosts, setallPosts] = useState(null);
  // const [isLoading, setisLoading] = useState(false);
  // const [isError, setisError] = useState(false);

  // function getAllPosts() {
  //   setisLoading(true);
  //   axios
  //     .get(`https://route-posts.routemisr.com/posts?sort=-createdAt`, {
  //       headers: { token: localStorage.getItem("tkn") },
  //     })
  //     .then(function (res) {
  //       console.log("axios res", res.data.posts);
  //       setallPosts(res.data.posts);
  //     })
  //     .catch(function (error) {
  //       console.log("axios error", error.response.data.error);
  //       setisError(true);
  //     })
  //     .finally(() => {
  //       setisLoading(false);
  //     });
  // }
  // useEffect(() => {
  //   getAllPosts();
  // }, []);
  function getAllPosts(){
    return  axios.get(`https://route-posts.routemisr.com/posts?sort=-createdAt`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tkn")}` 
          }
  }
)}

  const {data,isLoading,isError,isFetching} =useQuery({
    queryKey:["getAllPosts"],
    queryFn: getAllPosts,
  })

  // console.log("data",data);
  // console.log("isLoading",isLoading);
  // console.log("isError",isError);
  // console.log("isFetching",isFetching);
  

  if (isLoading) {
    return <LoaderPage />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }
  const allPosts= data.data.data.posts
  
  
  return (
    <>
    <div className="min-h-screen w-1/2 mx-auto p-2 gap-3 flex flex-col ">
      <title>Home | Social App</title>

      <PostCreation queryKey={["getAllPosts"]}/>
      {allPosts?.map((post) => (
        <PostCard posts={post} key={post._id} queryKey={["getAllPosts"]}/>
      ))}
    </div>
    </>  
  );
}
