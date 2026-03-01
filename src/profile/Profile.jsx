import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { SyncLoader } from "react-spinners";
import ProfilePosts from "./ProfilePosts";
import { useRef, useState } from "react";
import { LuImagePlus } from "react-icons/lu";
import { useMutation, useQueryClient } from "@tanstack/react-query"; // already imported via useQuery
import { Bounce, toast } from "react-toastify";
import { data } from "react-router-dom";

export default function ProfilePage() {
  const [ProfilePhoto, setProfilePhoto] = useState(null);
  const queryClient = useQueryClient();
  const photoRef = useRef(null);
  function handleUploadPhoto(e) {
    const values = new FormData();
    values.append("photo", e.target.files[0]);

    return axios.put(
      `https://route-posts.routemisr.com/users/upload-photo`,
      values,
      { headers: { Authorization: `Bearer ${localStorage.getItem("tkn")}` } },
    );
  }

  const { mutate: uploadPhoto } = useMutation({
    mutationFn: handleUploadPhoto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
      setProfilePhoto(data.data.data.photo);
      toast.success("Profile picture updated successfully", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    },
    onError: () => {
      toast.error("Something went wrong, try again later", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    },
  });

  function handleMyProfile() {
    return axios.get(`https://route-posts.routemisr.com/users/profile-data`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("tkn")}`,
      },
    });
  }

  const {
    data: profileData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["myProfile"],
    queryFn: handleMyProfile,

    select: (res) => {
      return res.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen ">
        <SyncLoader color="rgba(0, 255, 255, 1)" />
      </div>
    );
  }

  if (isError) {
    return <div>{error.message}</div>;
  }

  const { user } = profileData;

  const stats = [
    { label: "Followers", value: user.followersCount },
    { label: "Following", value: user.followingCount },
    { label: "Bookmarks", value: user.bookmarksCount },
  ];

  const infoItems = [
    {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
      label: "Gender",
      value: user.gender.charAt(0).toUpperCase() + user.gender.slice(1),
    },
    {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
      label: "Birthday",
      value: `${user.dateOfBirth.slice(0, 10)}`,
    },
    {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      label: "Email",
      value: user.email,
    },
    {
      icon: (
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      label: "Joined",
      value: `${user.createdAt.slice(0, 10)}`,
    },
  ];

  return (
    <>
      <div className="min-h-screen flex items-start justify-center py-5 px-4">
        <title> {user.name}'s Profile</title>
        <div className="w-full  bg-white rounded-2xl shadow-md overflow-hidden">
          
          <div className="h-40 bg-linear-to-br from-cyan-500 to-cyan-900 relative">
            {user.cover && (
              <img
                src={user.cover}
                alt="cover"
                className="w-full h-full object-cover"
              />
            )}
            <button className="absolute top-3 right-3 bg-white/20 hover:bg-white/30 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm transition">
              Edit Profile
            </button>
          </div>

          
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-10 mb-4">
              <div
                className="relative cursor-pointer group"
                onClick={() => photoRef.current.click()}
              >
                <img
                  src={user.photo}
                  alt={user.name}
                  className="w-20 h-20 rounded-full border-4 border-white shadow object-cover bg-gray-200"
                />
                <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <LuImagePlus className="text-white text-2xl" />
                </div>
                <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full" />
                <input
                  ref={photoRef}
                  onChange={uploadPhoto}
                  className="hidden"
                  type="file"
                  accept="image/*"
                />
              </div>
            </div>

            <h1 className="text-xl font-bold text-gray-900 leading-tight">
              {user.name}
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">{user.email}</p>

            
            <div className="grid grid-cols-3 gap-3 mt-5">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center bg-gray-50 rounded-xl py-3 border border-gray-100"
                >
                  <span className="text-xl font-bold text-gray-800">
                    {s.value}
                  </span>
                  <span className="text-xs text-gray-400 mt-0.5">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            
            <div className="border-t border-gray-100 my-5" />

          
            <ul className="space-y-3">
              {infoItems.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-3 text-sm"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-50 text-indigo-500 shrink-0">
                    {item.icon}
                  </span>
                  <span className="text-gray-400 w-20 shrink-0">
                    {item.label}
                  </span>
                  <span className="text-gray-700 font-medium truncate">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="-mt-40">
        <ProfilePosts />
      </div>
    </>
  );
}
