import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Input,
} from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useRef, useState } from "react";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { LuImagePlus } from "react-icons/lu";
import { Bounce, toast } from "react-toastify";

export default function PostCreation({ queryKey }) {
  const { isOpen, onOpen, onOpenChange,onClose } = useDisclosure();
  const [imagePreview, setImagePreview] = useState(null);
  const bodyRef = useRef(null);
  const imageRef = useRef(null);

  function handleCreatePost() {
    const values = new FormData();

    if (bodyRef.current.value) {
      values.append("body", bodyRef.current.value);
    }
    if (imageRef.current.value) {
      values.append("image", imageRef.current.files[0]);
    }

    return axios.post("https://route-posts.routemisr.com/posts", values, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("tkn")}`,
      },
    });
  }
  const queryClient = useQueryClient();
  const { isPending, mutate } = useMutation({
    mutationFn: handleCreatePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKey });
      onClose();
      bodyRef.current.value = "";
      imageRef.current.value = "";
      setImagePreview(null);
      toast.success("Post created successfully",{position: "top-right",
autoClose: 5000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,});
    },
    onError: () => {
      toast.error("Something went wrong, try again later",{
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

  function handleChangeImage(e) {
    setImagePreview(URL.createObjectURL(e.target.files[0]));
  }

  function handleClearImage() {
    setImagePreview(null);
    imageRef.current.value = "";
  }

  return (
    <>
      <Button className="w-full bg-cyan-500 text-white " onPress={onOpen}>
        Create Post
      </Button>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                New Post
              </ModalHeader>
              <ModalBody>
                <textarea
                  ref={bodyRef}
                  className="w-full h-40 p-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 bg-gray-50  "
                  placeholder="Write your post here"
                ></textarea>
              </ModalBody>
              <ModalBody>
                {imagePreview && (
                  <div className="relative">
                    <img src={imagePreview} alt="preview" />
                    <IoMdCloseCircleOutline
                      className="absolute top-1 right-1 text-xl cursor-pointer text-white "
                      onClick={handleClearImage}
                    />
                  </div>
                )}
              </ModalBody>
              <ModalFooter>
                <Button className="bg-transparent text-cyan-600 text-xl  ">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <LuImagePlus />
                  </label>
                  <input
                    id="file-upload"
                    ref={imageRef}
                    onChange={handleChangeImage}
                    className="hidden"
                    type="file"
                  />
                </Button>
                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <Button color="primary" onPress={mutate}>
                  Post
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
