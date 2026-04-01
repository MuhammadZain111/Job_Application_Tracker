"use client";
import { useState } from "react";
import React from 'react'



function SignUp() {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");



   const handleSignUp = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

     const data = await res.json();

    console.log(data);
    console.log("Data sent Sucessfully")
  };

 
  return (


    <div className="flex items-center justify-center  ">

    <form onSubmit={handleSignUp} className="flex flex-col items-start justify-center border-2 w-96 bg-gray-100  px-4 py-4 mt-4 "    >
     
      <h1 className="bold text-3xl"  >Sign Up</h1>

      <label >Email</label>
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

      <button className="bg-black text-white p-3 mt-4 "  type="submit">Sign Up </button>
    </form>

    </div>
  )
}

export default SignUp


