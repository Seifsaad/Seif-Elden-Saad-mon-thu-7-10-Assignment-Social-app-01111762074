import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";

/* 
{
    "name": "Ahmed Bahnasy",
    "email":"bahnasy2040101@gmail.com",
    "password":"Bahnasy@123",
    "rePassword":"Bahnasy@123",
    "dateOfBirth":"7-10-1994",
    "gender":"male"
}   
*/

const registerSchema = zod
  .object({
    name: zod
      .string()
      .nonempty("zod: name is required")
      .min(3, "zod:name Must be more than 3 character")
      .max(13, "zod:name Must be less than 13 character"),
    email: zod
      .string()
      .nonempty("zod: email is required")
      .email("zod:Email isn't in format"),
    password: zod
      .string()
      .nonempty("password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/g,
      ),
    rePassword: zod
      .string()
      .nonempty("password not match")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/g,
      ),
    dateOfBirth: zod.coerce
      .date("zod:invaled Date")
      .refine(function (fieldDate) {
        return new Date().getFullYear() - fieldDate.getFullYear() >= 18;
      }, "zod: age must be at least 18...")
      .transform(function (date) {
        return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
      }),
    gender: zod.enum(["male", "female"]),
  })
  .refine(
    function (obj) {
      return obj.password === obj.rePassword;
    },
    { path: "rePassword", error: "zod: Password are unmatch" },
  );

export default function Register() {
  const { handleSubmit, register, formState, setError, getValues } = useForm({
    defaultValues: {
      name: "",
      username: "seifsaad",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },

    mode: "onSubmit",

    resolver: zodResolver(registerSchema),
  });
  const [isSubmitSuccess, setisSubmitSuccess] = useState(false);
  const [messageError, setmessageError] = useState(null);
  const [isSubmitting, setisSubmitting] = useState(false);

  const navigate = useNavigate();

  function myHandleSubmit(values) {
    console.log("Submitting", values);
    setisSubmitting(true)

    axios
      .post("https://route-posts.routemisr.com/users/signup", values)
      .then(function (res) {
        console.log("axios res", res.data);
        setisSubmitSuccess(true);
         setTimeout(() => {
      setisSubmitSuccess(false);
      navigate("/login");
    }, 3000);
        
    })
    .catch(function (error) {
        console.log("axios error", error.data.message);
        setmessageError(error.data.message)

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
        Register Now
      </h1>
      {isSubmitSuccess && 
        <div className=" bg-green-400 mt-3 mx-auto rounded-2xl w-3/4 p-1 text-white">
          <p className="text-center">you are submit successfuly</p>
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
          <label htmlFor="name">User Name</label>
          <input
            id="name"
            {
              ...register("name")
              // ,{
              //     required:{value:true,message:"name is required"},
              //     minLength:{value:3,message:"min character must be at least 3 character"},
              //     maxLength:{value:13,message:"min character must be at least 13 character"},
              // }
            }
            type="text"
            className="w-full p-1.5 rounded-md border-2 border-white"
            placeholder="Enter user name....."
          />
        </div>
        {formState.errors.name && formState.touchedFields.name && (
          <p className="text-red-500">{formState.errors.name.message}</p>
        )}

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

        <div className="flex flex-col gap-2 mt-3">
          <label htmlFor="rePassword">Password condirmation</label>
          <input
            id="rePassword"
            {
              ...register("rePassword")
              // ,
              //     {
              //         required:{value:true,message:"password confirmation is required"},
              //         pattern:{value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/g,message:"password is not valid"},
              //         validate:{function(value){
              //             const passwordValue = getValues("password")
              //             if(value === passwordValue ){

              //                 return true
              //             }else{
              //                 return "password and the confirmation is not the same -_-"
              //             }
              //             }}

              //     }
              // )
            }
            type="password"
            className="w-full p-1.5 rounded-md border-2 border-white"
            placeholder="Enter re-password....."
          />
        </div>
        {formState.errors.rePassword && formState.touchedFields.rePassword && (
          <p className="text-red-500">{formState.errors.rePassword.message}</p>
        )}

        <div className="flex flex-col gap-2 mt-3">
          <label htmlFor="dateOfBirth">Date Of Birth</label>
          <input
            id="dateOfBirth"
            {
              ...register("dateOfBirth")
              // ,
              //     {
              //         required:{value:true,message:"date of birth is required"},
              //         valueAsDate:true,
              //         validate:function(value){
              //             const selecterdDate = value.getFullYear();
              //             const currentYear = new Date().getFullYear();
              //             if(currentYear-selecterdDate>=18){return true}else{ return "you must be at least 18 years old"}
              //         }
              //     }
              // )
            }
            type="date"
            className="w-full p-1.5 rounded-md border-2 border-white"
          />
        </div>
        {formState.errors.dateOfBirth &&
          formState.touchedFields.dateOfBirth && (
            <p className="text-red-500">
              {formState.errors.dateOfBirth.message}
            </p>
          )}

        <div className="flex gap-2 mt-3">
          <label htmlFor="male">Male</label>
          <input
            id="male"
            {
              ...register("gender")
              // ,
              //     {
              //         required:{value:true,message:"gender is required"}
              //     }
              // )
            }
            value="male"
            type="radio"
            name="gender"
          />
        </div>

        <div className="flex gap-2 mt-3">
          <label htmlFor="female">Female</label>
          <input
            id="female"
            {...register("gender")}
            value="female"
            type="radio"
            name="gender"
          />
        </div>
        {formState.errors.gender && formState.touchedFields.gender && (
          <p className="text-red-500">{formState.errors.gender.message}</p>
        )}

         <button disabled={isSubmitting} className="bg-cyan-950 hover:bg-cyan-300 hover:text-cyan-950 hover:font-bold w-1/5 text-white p-2 rounded-md mt-3">
          {isSubmitting ? <ClipLoader color="white" size={25} /> : "Register"}
        </button>
      </form>
    </>
  );
}
