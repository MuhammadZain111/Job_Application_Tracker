import { NextResponse } from "next/server";
import User from "@/models/User";
import { connectDB } from "@/lib/db";
import bcrypt from "bcryptjs";



export async function POST(req) {
 
    try {
   
   await  connectDB();
    const { email, password } = await req.json();

  
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const user = await User.create({
      email,
      password: hashedPassword,
    });


    return NextResponse.json({
      message: "User created successfully",
      userId: user._id,
    });
 
   
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}

