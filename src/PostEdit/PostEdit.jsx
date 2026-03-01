import {
  Modal, ModalContent, ModalHeader, ModalBody,
  ModalFooter, Button, useDisclosure,
} from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useContext, useRef, useState } from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { LuImagePlus } from "react-icons/lu";
import { Bounce, toast } from "react-toastify";
import { authContext } from "../context/AuthContext";

export default function PostEdit({ isOpen, onClose, cardId, queryKey, currentBody, currentImage, cardType, commentId }) {
  const [imagePreview, setImagePreview] = useState(currentImage || null);
  const bodyRef = useRef(null);
  const imageRef = useRef(null);

  // const {userId,}=useContext(authContext)
  console.log(cardType);
  
  console.log(cardId);
  console.log(commentId);
  
  

  function handleEditPost() {
    const values = new FormData();
    const commentValues = new FormData();

    if (bodyRef.current.value) values.append("body", bodyRef.current.value);
    if (imageRef.current?.files[0]) values.append("image", imageRef.current.files[0]);

    if (bodyRef.current.value) commentValues.append("content", bodyRef.current.value);
    if (imageRef.current?.files[0]) commentValues.append("image", imageRef.current.files[0]);
  
    


    if (cardType === "post") {
      return axios.put(`https://route-posts.routemisr.com/posts/${cardId}`, values, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tkn")}`,
        },
      });
    } else {
      return axios.put(`https://route-posts.routemisr.com/posts/${cardId}/comments/${commentId}`, commentValues, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("tkn")}`,
        },
      });
    }
  }

  const queryClient = useQueryClient();
  const { isPending, mutate } = useMutation({
    mutationFn: handleEditPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      onClose();
      toast.success(cardType === "post" ? "Post edited successfully" : "Comment edited successfully", {
        position: "top-right", autoClose: 5000,
        theme: "light", transition: Bounce,
      });
    },
    onError: () => {
      toast.error("Something went wrong, try again later", {
        position: "top-right", autoClose: 5000,
        theme: "light", transition: Bounce,
      });
    },
  });

  function handleChangeImage(e) {
    setImagePreview(URL.createObjectURL(e.target.files[0]));
  }

  function handleClearImage() {
    setImagePreview(null);
    imageRef.current.value = "";
  }

  return (
    <Modal isOpen={isOpen} onOpenChange={onClose}>
      <ModalContent>
        <ModalHeader>Edit Post</ModalHeader>
        <ModalBody>
          <textarea
            ref={bodyRef}
            defaultValue={currentBody}   // 👈 pre-fill existing body
            className="w-full h-40 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-gray-50"
            placeholder="Edit your post..."
          />
        </ModalBody>
        <ModalBody>
          {imagePreview && (
            <div className="relative">
              <img src={imagePreview} alt="preview" />
              <IoMdCloseCircleOutline
                className="absolute top-1 right-1 text-xl cursor-pointer text-white"
                onClick={handleClearImage}
              />
            </div>
          )}
        </ModalBody>
        <ModalFooter>
          <Button className="bg-transparent text-cyan-600 text-xl">
            <label htmlFor="edit-file-upload" className="cursor-pointer">
              <LuImagePlus />
            </label>
            <input
              id="edit-file-upload"
              ref={imageRef}
              onChange={handleChangeImage}
              className="hidden"
              type="file"
            />
          </Button>
          <Button color="danger" variant="light" onPress={onClose}>Cancel</Button>
          <Button color="primary" isLoading={isPending} onPress={mutate}>Save</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}