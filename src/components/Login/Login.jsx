import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { authContext } from "../../context/AuthContext";

/* 
{
    "email":"bahnasy2040101@gmail.com",
    "password":"Bahnasy@123",
}   
*/

const loginSchema = zod
  .object({
    email: zod
      .string()
      .nonempty("zod: email is required")
      .email("zod:Email isn't in format"),
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/g,
      )})

export default function Login(){
  const { handleSubmit, register, formState, setError, getValues } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },

    mode: "onSubmit",

    resolver: zodResolver(loginSchema),
  });
  const [isSubmitSuccess, setisSubmitSuccess] = useState(false);
  const [messageError, setmessageError] = useState(null);
  const [isSubmitting, setisSubmitting] = useState(false);
  const{handleAutenticatedUserToken} =useContext(authContext)
  const navigate = useNavigate();

  function myHandleSubmit(values) {
    console.log("Submitting", values);
    setisSubmitting(true)

    axios
      .post("https://route-posts.routemisr.com/users/signin", values)
      .then(function (res) {
        // const userToken = res.data.token  
        // console.log("axios res", res.data.token);
        console.log(res.data);
        
         handleAutenticatedUserToken(res.data.data.token)
         localStorage.setItem('tkn', res.data.data.token)

        setisSubmitSuccess(true);
            setTimeout(() => {
      setisSubmitSuccess(false);
      navigate("/home");
    }, 3000);

    
    })
    .catch(function (error) {
        console.log("axios error", error.response);
        setmessageError(error.response.data.error)

      }).finally(()=>{
        setisSubmitting(false)
      });


    setTimeout(() => {
      setmessageError(null);
    }, 3000);
    // if(values.password === values.rePassword){
    //     console.log("call api...");

    // }else{
    //     console.log("error>>>");

    //     setError("rePassword",{message:"passowrd and it's confirmation are unmatch"})
    // }
  }

  return (
    <>
      <h1 className="font-bold text-6xl text-white animate-pulse">
        Login Now
      </h1>
      {isSubmitSuccess && 
        <div className=" bg-green-400 mt-3 mx-auto rounded-2xl w-3/4 p-1 text-white">
          <p className="text-center">Login successfuly</p>
        </div>
      }
      {messageError && 
        <div className=" bg-red-600 mx-auto mt-3 rounded-2xl w-3/4 p-1 text-white">
          <p className="text-center">{messageError}</p>
        </div>
      }
      <form
        onSubmit={handleSubmit(myHandleSubmit)}
        className="mt-5 w-1/2 mx-auto"
      >

        <div className="flex flex-col gap-2 mt-3">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            {
              ...register("email")
              // ,
              //     {
              //         required:{value:true,message:"email is required"},
              //         pattern:{value:/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/g,message:"email is not valid"},

              //     }
              // )
            }
            type="email"
            className="w-full p-1.5 rounded-md border-2 border-white"
            placeholder="Enter email....."
          />
        </div>
        {formState.errors.email && formState.touchedFields.email && (
          <p className="text-red-500">{formState.errors.email.message}</p>
        )}

        <div className="flex flex-col gap-2 mt-3">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            {
              ...register("password")
              //     ,{
              //         required:{value:true,message:"password is required"},
              //         minLength:{value:3,message:"min character must be at least 3 character"},
              //         maxLength:{value:13,message:"min character must be at least 13 character"},
              //         pattern:{value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/g,message:"password is not valid"},

              //     }
              // )
            }
            type="password"
            className="w-full p-1.5 rounded-md border-2 border-white"
            placeholder="Enter password....."
          />
        </div>
        {formState.errors.password && formState.touchedFields.password && (
          <p className="text-red-500">{formState.errors.password.message}</p>
        )}

         <button disabled={isSubmitting} className="bg-cyan-950 hover:bg-cyan-300 hover:text-cyan-950 hover:font-bold w-1/5 text-white p-2 rounded-md mt-3">
          {isSubmitting ? <ClipLoader color="white" size={25} /> : "Login"}
        </button>
      </form>
    </>
  );
}
