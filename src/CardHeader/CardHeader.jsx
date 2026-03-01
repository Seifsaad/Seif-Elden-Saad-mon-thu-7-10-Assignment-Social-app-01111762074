import {
  CardHeader,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Image,
} from "@heroui/react";
import React, { useContext, useState } from "react";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { MdDelete, MdEdit } from "react-icons/md";
import { authContext } from "../context/AuthContext";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { QueryClient } from "@tanstack/react-query";
import { Bounce, toast } from "react-toastify";
import PostEdit from "../PostEdit/PostEdit";

export default function MyCardHeader({
  photo,
  name,
  createdAt,
  userCardId,
  cardId,
  commentId,
  cardType,
  queryKey,
  postBody,
  postImage
}) {
  const { userId } = useContext(authContext);
  const isOwner = userCardId === userId;
  const [isEditOpen, setIsEditOpen] = useState(false);

  

  const endPoint= cardType === "post" ? "posts" : "comments"

  function handleDeletePost() {
    return axios.delete(cardType === "post" ? `https://route-posts.routemisr.com/posts/${cardId}` : `https://route-posts.routemisr.com/posts/${cardId}/comments/${commentId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("tkn")}`,
      },
    });
  }

  const queryClient = useQueryClient();

  const { isPending, mutate: deletePostMutation } = useMutation({
    mutationFn: handleDeletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKey });
      toast.success(endPoint === "post" ? "Post deleted successfully" : "Comment deleted successfully", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
    onError: () => {
      toast.error("Something went wrong, try again later", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
    },
  });

  return (
    <CardHeader className="flex gap-3 justify-between">
      <div className="flex gap-3">
        <Image
          alt="heroui logo"
          height={40}
          radius="sm"
          // src="https://avatars.githubusercontent.com/u/86160567?s=200&v=4"
          src={photo}
          width={40}
        />
        <div className="flex flex-col">
          <p className="text-md">{name}</p>
          <p className="text-small text-default-500">
            {createdAt.slice(0, 10)}
          </p>
        </div>
      </div>
      {isOwner && (
        <Dropdown>
          <DropdownTrigger>
            <HiOutlineDotsVertical />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="delete" color="danger">
              <div
                onClick={deletePostMutation}
                className="flex gap-2  justify-center items-center"
              >
                <p>Delete</p>
                <MdDelete />
              </div>
            </DropdownItem>
            <DropdownItem key="edit" color="warning">
              <div onClick={() => setIsEditOpen(true)} className="flex gap-2 justify-center items-center">
                <p>Edit</p>
                <MdEdit />
              </div>
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
        
      )}
      {isEditOpen && (
  <PostEdit
    isOpen={isEditOpen}
    onClose={() => setIsEditOpen(false)}
    cardId={cardId}
    commentId={commentId}
    cardType={cardType}
    queryKey={queryKey}
    currentBody={postBody}
    currentImage={postImage}
  />
)}
    </CardHeader>
  );
}
