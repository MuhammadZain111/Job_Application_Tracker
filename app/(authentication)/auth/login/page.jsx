"use client";
import { useState } from "react";
import React from 'react';
// import { useSearchParams }  from "next/navigation";
import Link from "next/link";


function Login() {

  // const params = useSearchParams();
  // const error = params.get("error");

  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

   const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

     const data = await res.json();
    console.log(data);
  };

 
  return (

    <div className="flex items-center justify-center ">
{/* 
    {error === "unauthorized" && (
        <p className="text-red-500 text-black  ">
          You must login first
        </p>
      )} */}


    <form onSubmit={handleLogin} className="flex flex-col items-start justify-center border-2 w-96 bg-gray-100  px-4 py-4 mt-4 "    >
     
      <h1 className="bold text-3xl"  >Login </h1>

      <label>Email</label>
      <input
        className="w-64 p-2 border text-black border-gray-300 rounded bg-white"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />


      <label>Password</label>
      <input
         className="w-64 p-2 border text-black border-gray-300 rounded bg-white"
        placeholder="Password"
        type="password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="bg-black text-white p-3 mt-4  hover:cursor-pointer "  type="submit">Login </button>
       
       <p>Dont Have An Account</p>
       <Link href="/auth/signup">Sign Up</Link>

    </form>

    </div>


)
}

export default Login
