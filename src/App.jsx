import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Register from "./components/Register/Register";
import Login from "./components/Login/Login";
import { HeroUIProvider, Toast } from "@heroui/react";
import AuthContextProvider from "./context/AuthContext";
import Profile from "./profile/Profile";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import AuthProtectedRoute from "./ProtectedRoute/AuthProtectedRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PostDetails from "./components/PostDetails/PostDetails";
import { ToastContainer } from "react-toastify";
import { Offline } from "react-detect-offline";
import { VscError } from "react-icons/vsc";



const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        ),
      },
      {
        path: "home",
        element: (
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        ),
      },
      {
        path: "register",
        element: (
          <AuthProtectedRoute>
            <Register />
          </AuthProtectedRoute>
        ),
      },
      {
        path: "login",
        element: (
          <AuthProtectedRoute>
            <Login />
          </AuthProtectedRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "PostDetails/:id",
        element: (
          <ProtectedRoute>
            <PostDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: (
          <div className="bg-gray-600 h-screen flex justify-center items-center">
            <h1>4 0 4</h1>
          </div>
        ),
      },
    ],
  },
]);

const queryClientConfig = new QueryClient();

export default function App() {
  return (
    <>
      <QueryClientProvider client={queryClientConfig} >
        <AuthContextProvider>
          <HeroUIProvider>
            <RouterProvider router={router} />
            <ToastContainer />  
          </HeroUIProvider>
        </AuthContextProvider>
      </QueryClientProvider>

      <Offline>
        <div className="fixed bottom-20 left-5 w-fit p-2 rounded gap-2   flex justify-center items-center bg-red-600 text-white ">
          <VscError className="text-xl" />
          <p>You are offline</p>
        </div>
      </Offline>

    </>
  );
}
